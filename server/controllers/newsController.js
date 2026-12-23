
const categories = {
  all: '(flood OR earthquake OR wildfire OR cyclone OR hurricane OR landslide OR tsunami OR drought OR "natural disaster")',
  flood: '(flood OR flooding)',
  earthquake: '(earthquake OR seismic)',
  fire: '(wildfire OR "forest fire")',
  cyclone: '(cyclone OR hurricane OR typhoon)',
  landslide: '(landslide OR mudslide)',
  tsunami: 'tsunami',
  drought: 'drought'
};

const newsCache = new Map();
const pendingRequests = new Map();

const CACHE_DURATION = 5 * 60 * 1000;
const ARTICLES_PER_PAGE = 10;

const getDisasterNews = async (req, res) => {
  // Prevent browser and intermediary HTTP caching.
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  res.set("Pragma", "no-cache");
  res.set("Expires", "0");

  const category = (req.query.category || "all").toLowerCase();
  const search = (req.query.search || "").trim();
  const page = Number(req.query.page || 1);

  if (!categories[category]) {
    return res.status(400).json({
      success: false,
      message: "Invalid news category"
    });
  }

  if (search.length > 60) {
    return res.status(400).json({
      success: false,
      message: "Search keyword must be 60 characters or fewer."
    });
  }

  if (!Number.isInteger(page) || page < 1 || page > 100) {
    return res.status(400).json({
      success: false,
      message: "Invalid page number."
    });
  }

  const apiKey = process.env.GNEWS_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      success: false,
      message: "GNews API key is not configured"
    });
  }

  const query = search
    ? `(${categories[category]}) AND (${search})`
    : categories[category];

  const cacheKey = `${category}|${search.toLowerCase()}|${page}`;

  // Check backend cache.
  const cached = newsCache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    console.log(`News cache hit: ${cacheKey}`);
    return res.status(200).json(cached.data);
  }

  try {
    let requestPromise = pendingRequests.get(cacheKey);

    // Reuse an existing request if one is already running.
    if (!requestPromise) {
      const params = new URLSearchParams({
        q: query,
        lang: "en",
        max: String(ARTICLES_PER_PAGE),
        page: String(page),
        sortby: "publishedAt",
        nullable: "image,description"
      });

      requestPromise = (async () => {
        const response = await fetch(
          `https://gnews.io/api/v4/search?${params}`,
          {
            headers: {
              "X-Api-Key": apiKey
            },
            signal: AbortSignal.timeout(20000)
          }
        );

        const data = await response.json();

        if (!response.ok) {
          const error = new Error(
            data.errors?.[0] || "News provider request failed"
          );

          error.status = response.status;
          throw error;
        }

        const articles = (data.articles || []).map((article) => ({
          title: article.title,
          description: article.description,
          url: article.url,
          image: article.image,
          publishedAt: article.publishedAt,
          source: article.source?.name || "Unknown source"
        }));

        const totalArticles = Number(data.totalArticles) || 0;

        return {
          success: true,
          category,
          search,
          page,
          count: articles.length,
          totalArticles,
          hasMore: page * ARTICLES_PER_PAGE < totalArticles,
          articles,
          source: "GNews"
        };
      })();

      pendingRequests.set(cacheKey, requestPromise);
    } else {
      console.log(`Reusing pending news request: ${cacheKey}`);
    }

    const result = await requestPromise;

    // Save successful response in backend cache.
    newsCache.set(cacheKey, {
      data: result,
      timestamp: Date.now()
    });

    return res.status(200).json(result);

  } catch (error) {
    console.error("Disaster news error:", error.message);

    if (error.status === 429) {
      return res.status(503).json({
        success: false,
        message: "News provider is busy. Please wait before trying again."
      });
    }

    if (
      error.name === "TimeoutError" ||
      error.name === "AbortError"
    ) {
      return res.status(504).json({
        success: false,
        message: "News provider request timed out."
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to fetch disaster news right now."
    });

  } finally {
    pendingRequests.delete(cacheKey);
  }
};

module.exports = { getDisasterNews };
