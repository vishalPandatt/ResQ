
import { useEffect, useState } from "react";
import {
  ExternalLink,
  RefreshCw,
  Newspaper,
  Search,
  X,
  LoaderCircle,
} from "lucide-react";

import api from "../services/api";
import "./DisasterNews.css";

const categories = [
  { label: "All News", value: "all" },
  { label: "Flood", value: "flood" },
  { label: "Earthquake", value: "earthquake" },
  { label: "Fire", value: "fire" },
  { label: "Cyclone", value: "cyclone" },
  { label: "Landslide", value: "landslide" },
  { label: "Tsunami", value: "tsunami" },
  { label: "Drought", value: "drought" },
];

function DisasterNews() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("all");

  const [searchInput, setSearchInput] = useState("");
  const [activeSearch, setActiveSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [error, setError] = useState("");

  const fetchNews = async (
    selectedCategory,
    search,
    pageNumber = 1,
    append = false
  ) => {
    try {
      setError("");

      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      const response = await api.get("/news", {
        params: {
          category: selectedCategory,
          search,
          page: pageNumber,
        },
        headers: {
          "Cache-Control": "no-store",
          Pragma: "no-cache",
        },
      });

      const data = response.data;
      const newArticles = data.articles || [];

      if (append) {
        setArticles((previous) => {
          const existingUrls = new Set(
            previous.map((article) => article.url)
          );

          const uniqueArticles = newArticles.filter(
            (article) => !existingUrls.has(article.url)
          );

          return [...previous, ...uniqueArticles];
        });
      } else {
        setArticles(newArticles);
      }

      setPage(pageNumber);
      setHasMore(Boolean(data.hasMore));

    } catch (err) {
      console.error("News fetch error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load disaster news. Please try again."
      );

    } finally {
      setLoading(false);
      setLoadingMore(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    setArticles([]);
    setPage(1);
    setHasMore(false);

    fetchNews(category, activeSearch, 1, false);

  }, [category, activeSearch]);

  const handleSearch = (event) => {
    event.preventDefault();

    const search = searchInput.trim();

    if (search.length > 60) {
      setError("Search keyword must be 60 characters or fewer.");
      return;
    }

    setError("");
    setActiveSearch(search);
  };

  const clearSearch = () => {
    setSearchInput("");
    setActiveSearch("");
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchNews(category, activeSearch, 1, false);
  };

  const handleLoadMore = () => {
    if (!loadingMore && hasMore) {
      fetchNews(category, activeSearch, page + 1, true);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="disaster-news-section" id="news">
      <div className="disaster-news-container">

        {/* HEADING */}
        <div className="news-heading">
          <div>
            <span className="news-subtitle">STAY INFORMED</span>
            <h2>Latest Disaster News</h2>
            <p>
              Stay updated with the latest disaster-related news
              from around the world.
            </p>
          </div>

          <button
            className="news-refresh-btn"
            onClick={handleRefresh}
            disabled={loading || refreshing || loadingMore}
          >
            <RefreshCw
              size={16}
              className={refreshing ? "news-spin" : ""}
            />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* SEARCH */}
        <form className="news-search-form" onSubmit={handleSearch}>
          <div className="news-search-input-wrapper">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search disaster news by keyword..."
              value={searchInput}
              maxLength={60}
              onChange={(event) => setSearchInput(event.target.value)}
            />

            {searchInput && (
              <button
                type="button"
                className="news-clear-search"
                onClick={clearSearch}
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <button type="submit" className="news-search-btn">
            Search
          </button>
        </form>

        {activeSearch && (
          <div className="news-active-search">
            Showing results for: <strong>{activeSearch}</strong>

            <button type="button" onClick={clearSearch}>
              Clear search
            </button>
          </div>
        )}

        {/* CATEGORY FILTERS */}
        <div className="news-category-filters">
          {categories.map((item) => (
            <button
              key={item.value}
              className={`news-filter-btn ${
                category === item.value ? "active" : ""
              }`}
              onClick={() => setCategory(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* NEWS CONTENT */}
        {loading ? (
          <div className="news-message">
            <RefreshCw className="news-spin" size={28} />
            <p>Loading latest disaster news...</p>
          </div>
        ) : error && articles.length === 0 ? (
          <div className="news-message news-error">
            <p>{error}</p>

            <button
              onClick={() =>
                fetchNews(category, activeSearch, 1, false)
              }
            >
              Try Again
            </button>
          </div>
        ) : articles.length === 0 ? (
          <div className="news-message">
            <Newspaper size={32} />
            <p>No news articles found. Try another search or category.</p>
          </div>
        ) : (
          <>
            {error && (
              <div className="news-message news-error">
                <p>{error}</p>
                <button
                  onClick={() =>
                    fetchNews(category, activeSearch, page + 1, true)
                  }
                >
                  Try Again
                </button>
              </div>
            )}

            <div className="news-results-count">
              Showing {articles.length} news articles
            </div>

            <div className="disaster-news-grid">
              {articles.map((article, index) => (
                <article
                  className="disaster-news-card"
                  key={article.url || index}
                >
                  <div className="news-image-wrapper">
                    {article.image ? (
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="news-image-placeholder">
                        <Newspaper size={38} />
                        <span>Disaster News</span>
                      </div>
                    )}
                  </div>

                  <div className="news-card-content">
                    <div className="news-card-meta">
                      <span>{article.source || "News Source"}</span>
                      <span>{formatDate(article.publishedAt)}</span>
                    </div>

                    <h3>{article.title}</h3>

                    <p>
                      {article.description ||
                        "Read the full report for more information about this event."}
                    </p>

                    {article.url && (
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="news-read-more"
                      >
                        Read Full Article
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* LOAD MORE */}
            <div className="news-load-more-wrapper">
              {hasMore ? (
                <button
                  className="news-load-more-btn"
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                >
                  {loadingMore ? (
                    <>
                      <LoaderCircle
                        size={17}
                        className="news-spin"
                      />
                      Loading...
                    </>
                  ) : (
                    "Load More News"
                  )}
                </button>
              ) : (
                <p className="news-end-message">
                  You've reached the end of the available news.
                </p>
              )}
            </div>
          </>
        )}

        <div className="news-source-note">
          News provided by GNews. Articles belong to their respective
          publishers. News reports are not official emergency alerts.
        </div>

      </div>
    </section>
  );
}

export default DisasterNews;
