import React, { useEffect, useMemo, useState } from "react";
import stories from "./stories.json";

const baseUrl = import.meta.env.BASE_URL;
const languages = ["All Languages", "English", "Bisaya", "Tagalog"];
const categories = ["All Genres", ...new Set(stories.map((story) => story.category))];
const storyArt = [
  `${baseUrl}images/01-paper-boat.jpg`,
  `${baseUrl}images/02-mango-sharing.jpg`,
  `${baseUrl}images/03-library-reading.jpg`,
  `${baseUrl}images/04-stargazing.jpg`,
  `${baseUrl}images/05-classroom-helper.jpg`,
  `${baseUrl}images/06-rainy-umbrella.jpg`,
  `${baseUrl}images/07-sewing-button.jpg`,
  `${baseUrl}images/08-rooftop-garden.jpg`,
  `${baseUrl}images/09-art-class.jpg`,
  `${baseUrl}images/10-clockmaker.jpg`,
  `${baseUrl}images/11-school-choir.jpg`,
  `${baseUrl}images/12-storybook.jpg`
];
function getStoryImage(story) {
  const match = String(story.id).match(/(\d+)$/);
  const storyNumber = match ? Number(match[1]) : 1;
  const index = (storyNumber - 1) % storyArt.length;
  return storyArt[index];
}

function Header({ darkMode, onToggleTheme, favoriteCount, onLogout, user, currentPage, onNavigate }) {
  return (
    <header className="topbar">
      <a className="brand" href={`${baseUrl}#home`} aria-label="StoryNest home" onClick={(event) => onNavigate("home", event)}>
        <span className="brand-icon">S</span>
        <span>story<span>nest</span></span>
      </a>
      <nav className="navigation" aria-label="Main navigation">
        <a href={`${baseUrl}#home`} aria-current={currentPage === "home" ? "page" : undefined} onClick={(event) => onNavigate("home", event)}>Home</a>
        <a href={`${baseUrl}#/library`} aria-current={currentPage === "library" ? "page" : undefined} onClick={(event) => onNavigate("library", event)}>Library</a>
        <a href={`${baseUrl}#/about`} aria-current={currentPage === "about" ? "page" : undefined} onClick={(event) => onNavigate("about", event)}>About</a>
      </nav>
      <div className="header-actions">
        <span className="welcome-user">Hi, {user?.name?.split(" ")[0]}</span>
        <button className="logout-button" type="button" onClick={onLogout}>Log out</button>
        <a className="favorite-shortcut" href={`${baseUrl}#/library`} title="Your saved stories" onClick={(event) => onNavigate("library", event)}>♡ <span>{favoriteCount}</span></a>
        <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label="Toggle color theme">
          {darkMode ? "☀" : "☾"}
        </button>
      </div>
    </header>
  );
}

function Hero({ totalStories, onExplore }) {
  return (
    <section className="hero" id="home">
      <div className="hero-text">
        <span className="overline"><span className="tiny-star">✦</span> A LITTLE SPACE FOR BIG IMAGINATIONS</span>
        <h1>Every story<br />opens a <em>new world.</em></h1>
        <p>Find a quiet moment, choose a language, and let a new story take you somewhere wonderful.</p>
        <div className="hero-buttons">
          <button className="primary-button" onClick={onExplore}>Explore stories <span>↗</span></button>
          <span className="hero-caption">Original short stories in three languages</span>
        </div>
        <div className="hero-numbers">
          <div><strong>{totalStories}</strong><span>Short stories</span></div>
          <div><strong>03</strong><span>Languages</span></div>
          <div><strong>∞</strong><span>Imagination</span></div>
        </div>
      </div>
      <div className="hero-art">
        <div className="hero-photo">
          <img src="https://images.unsplash.com/photo-1669348849154-25e23e2ccf05?auto=format&fit=crop&w=1200&q=85" alt="A real library interior with bookshelves" />
        </div>
        <div className="floating-note note-one"><span>✧</span><div><b>Take your time</b><small>Enjoy every page</small></div></div>
        <div className="floating-note note-two"><span className="note-heart">♡</span><div><b>Save a favorite</b><small>Keep it close</small></div></div>
        <div className="art-stamp">READ<br />DREAM<br />REPEAT</div>
      </div>
    </section>
  );
}

function StoryCard({ story, isFavorite, isRead, onOpen, onFavorite }) {
  const colors = {
    English: "english",
    Bisaya: "bisaya",
    Tagalog: "tagalog"
  };
  return (
    <article className="story-card">
      <div className={`story-card-top ${colors[story.language]}`}>
        <img className="story-artwork" src={getStoryImage(story)} alt={`Illustration for ${story.title}`} loading="lazy" />
        <span className="book-symbol">✧</span>
        <span className="language-label">{story.language}</span>
        <button
          className={`heart-button ${isFavorite ? "favorited" : ""}`}
          onClick={() => onFavorite(story.id)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          title={isFavorite ? "Remove from favorites" : "Save story"}
        >{isFavorite ? "♥" : "♡"}</button>
        <span className="story-number">{story.id}</span>
      </div>
      <div className="story-card-body">
        <div className="story-meta"><span>{story.category}</span><span>{story.readTime} min read</span></div>
        <h3>{story.title}</h3>
        <p>{story.summary}</p>
        <div className="story-card-footer">
          <button className="read-link" onClick={() => onOpen(story)}>Read story <span>→</span></button>
          {isRead && <span className="read-status">✓ Read</span>}
        </div>
      </div>
    </article>
  );
}

function ReaderModal({ story, onClose, onMarkRead, isRead, fontScale, onFontScale }) {
  if (!story) return null;
  return (
    <div className="reader-backdrop" role="presentation" onClick={onClose}>
      <article className="reader-window" role="dialog" aria-modal="true" aria-labelledby="reader-title" onClick={(event) => event.stopPropagation()}>
        <div className={`reader-cover ${story.language.toLowerCase()}`}>
          <img className="reader-artwork" src={getStoryImage(story)} alt={`Illustration for ${story.title}`} />
          <button className="reader-close" onClick={onClose} aria-label="Close reader">×</button>
          <span className="reader-language">{story.language} · {story.category}</span>
          <span className="reader-decoration">✧</span>
          <h2 id="reader-title">{story.title}</h2>
          <p>{story.summary}</p>
          <span className="reader-readtime">{story.readTime} MIN READ</span>
        </div>
        <div className="reader-toolbar">
          <span>STORY PAGE</span>
          <div className="font-controls">
            <button onClick={() => onFontScale(Math.max(14, fontScale - 1))} aria-label="Decrease text size">A−</button>
            <button onClick={() => onFontScale(Math.min(22, fontScale + 1))} aria-label="Increase text size">A+</button>
          </div>
        </div>
        <div className="reader-content" style={{ fontSize: `${fontScale}px` }}>
          {story.content.split("\n\n").map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
        <div className="reader-bottom">
          <span>{isRead ? "You have read this story" : "Enjoyed this story?"}</span>
          <button className="primary-button" onClick={() => onMarkRead(story.id)}>Done reading ✓</button>
        </div>
      </article>
    </div>
  );
}

function Library({ onOpen, onFavoriteCountChange }) {
  const [language, setLanguage] = useState("All Languages");
  const [category, setCategory] = useState("All Genres");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("all");
  const [page, setPage] = useState(1);
  const pageSize = 9;
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("storynest-favorites") || "[]"); }
    catch { return []; }
  });
  const [readStories, setReadStories] = useState(() => {
    try { return JSON.parse(localStorage.getItem("storynest-read") || "[]"); }
    catch { return []; }
  });

  function toggleFavorite(id) {
    setFavorites((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      localStorage.setItem("storynest-favorites", JSON.stringify(next));
      onFavoriteCountChange(next.length);
      return next;
    });
  }

  function markRead(id) {
    setReadStories((current) => {
      const next = current.includes(id) ? current : [...current, id];
      localStorage.setItem("storynest-read", JSON.stringify(next));
      return next;
    });
  }

  const visibleStories = useMemo(() => stories.filter((story) => {
    const matchesLanguage = language === "All Languages" || story.language === language;
    const matchesCategory = category === "All Genres" || story.category === category;
    const matchesSearch = `${story.title} ${story.summary} ${story.category} ${story.language}`.toLowerCase().includes(search.toLowerCase());
    const matchesView = view === "all" || (view === "favorites" && favorites.includes(story.id)) || (view === "read" && readStories.includes(story.id));
    return matchesLanguage && matchesCategory && matchesSearch && matchesView;
  }), [language, category, search, view, favorites, readStories]);

  const totalPages = Math.max(1, Math.ceil(visibleStories.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageStories = visibleStories.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <section className="library-section" id="library">
      <div className="section-heading">
        <div><span className="overline">THE STORY COLLECTION</span><h2>Find your next <em>favorite.</em></h2><p>{stories.length} original short stories. Choose a page to browse without endless scrolling.</p></div>
        <span className="section-side-note">02 / YOUR LIBRARY</span>
      </div>
      <div className="library-controls">
        <label className="search-field"><span>⌕</span><input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search stories, topics..." aria-label="Search stories" /></label>
        <div className="filter-row">
          <label className="select-wrap"><span>Language</span><select value={language} onChange={(event) => { setLanguage(event.target.value); setPage(1); }}>{languages.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="select-wrap"><span>Genre</span><select value={category} onChange={(event) => { setCategory(event.target.value); setPage(1); }}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <div className="view-tabs" aria-label="Story view">
            <button className={view === "all" ? "active" : ""} onClick={() => { setView("all"); setPage(1); }}>All stories</button>
            <button className={view === "favorites" ? "active" : ""} onClick={() => { setView("favorites"); setPage(1); }}>♡ Saved</button>
            <button className={view === "read" ? "active" : ""} onClick={() => { setView("read"); setPage(1); }}>✓ Read</button>
          </div>
        </div>
      </div>
      <div className="collection-summary">
        <span>Showing <b>{visibleStories.length}</b> of {stories.length} stories</span>
        <span>{favorites.length} saved · {readStories.length} read</span>
      </div>
      {visibleStories.length > 0 ? (
        <div className="story-grid">
          {pageStories.map((story) => (
            <StoryCard key={story.id} story={story} isFavorite={favorites.includes(story.id)} isRead={readStories.includes(story.id)} onOpen={(selected) => { markRead(selected.id); onOpen(selected); }} onFavorite={toggleFavorite} />
          ))}
        </div>
      ) : (
        <div className="empty-library"><span>✧</span><h3>No stories found</h3><p>Try another search or change your filters.</p><button className="text-button" onClick={() => { setSearch(""); setLanguage("All Languages"); setCategory("All Genres"); setView("all"); setPage(1); }}>Show all stories</button></div>
      )}
      {visibleStories.length > 0 && <nav className="pagination" aria-label="Story pages">
        <button className="page-button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={safePage === 1}>← Previous</button>
        <div className="page-numbers">{Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => <button key={number} className={`page-button page-number ${safePage === number ? "active" : ""}`} onClick={() => setPage(number)} aria-current={safePage === number ? "page" : undefined}>{number}</button>)}</div>
        <button className="page-button" onClick={() => setPage((current) => Math.min(totalPages, current + 1))} disabled={safePage === totalPages}>Next →</button>
      </nav>}
      <p className="page-caption">Page {safePage} of {totalPages} · Showing {pageStories.length} stories</p>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-decoration">“</div>
      <div className="about-content">
        <span className="overline">A NOTE FROM STORYNEST</span>
        <h2>Stories bring us<br /><em>closer together.</em></h2>
        <p>StoryNest is a simple reading platform made for readers who enjoy short, meaningful stories. Explore stories in English, Bisaya, and Tagalog, and discover different voices, lessons, and little adventures.</p>
        <div className="language-pills"><span>English</span><span>Bisaya</span><span>Tagalog</span></div>
      </div>
      <div className="about-illustration">
        <img src="https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=900&q=85" alt="Cozy reading nook with books and warm light" loading="lazy" />
      </div>
    </section>
  );
}

function Footer({ onNavigate }) {
  const footerLinks = [
    { label: "Home", page: "home", href: `${baseUrl}#home` },
    { label: "Library", page: "library", href: `${baseUrl}#/library` },
    { label: "About", page: "about", href: `${baseUrl}#/about` }
  ];
  return (
    <footer className="footer">
      <a className="brand" href={`${baseUrl}#home`} onClick={(event) => onNavigate("home", event)}><span className="brand-icon">S</span><span>story<span>nest</span></span></a>
      <p>A little world made of words.</p>
      <nav>{footerLinks.map((item) => <a key={item.page} href={item.href} onClick={(event) => onNavigate(item.page, event)}>{item.label}</a>)}</nav>
      <small>© {new Date().getFullYear()} StoryNest · Original short-story collection</small>
    </footer>
  );
}


function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function getUsers() {
    try { return JSON.parse(localStorage.getItem("storynest-users") || "[]"); }
    catch { return []; }
  }

  function submit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    const normalizedEmail = email.trim().toLowerCase();

    if (mode === "signup") {
      if (password.length < 6) return setError("Password must be at least 6 characters.");
      if (password !== confirmPassword) return setError("Passwords do not match.");
      const users = getUsers();
      if (users.some((user) => user.email === normalizedEmail)) return setError("This email is already registered.");
      const user = { name: name.trim(), email: normalizedEmail, password };
      localStorage.setItem("storynest-users", JSON.stringify([...users, user]));
      localStorage.setItem("storynest-session", JSON.stringify({ name: user.name, email: user.email }));
      onLogin({ name: user.name, email: user.email });
      return;
    }

    if (mode === "login") {
      const user = getUsers().find((item) => item.email === normalizedEmail && item.password === password);
      if (!user) return setError("Incorrect email or password. Please try again.");
      const session = { name: user.name, email: user.email };
      localStorage.setItem("storynest-session", JSON.stringify(session));
      onLogin(session);
      return;
    }

    const user = getUsers().find((item) => item.email === normalizedEmail);
    if (!user) return setError("No account was found with that email.");
    setMessage("Account found. For this demo, your password is stored only in this browser. Return to Login and enter your password.");
  }

  return (
    <   main className="auth-page">
      <section className="auth-card">
        <a className="brand auth-brand" href="#auth"><span className="brand-icon">S</span><span>story<span>nest</span></span></a>
        <div className="auth-heading">
          <span className="overline">A LITTLE SPACE FOR BIG IMAGINATIONS</span>
          <h1>{mode === "login" ? "Welcome back." : mode === "signup" ? "Create your account." : "Find your account."}</h1>
          <p>{mode === "login" ? "Sign in and continue your reading journey." : mode === "signup" ? "Join StoryNest and discover stories in three languages." : "Enter the email address you used to register."}</p>
        </div>
        <form className="auth-form" onSubmit={submit}>
          {mode === "signup" && <label>Full name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required autoComplete="name" /></label>}
          <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required autoComplete="email" /></label>
          {mode !== "forgot" && <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder={mode === "signup" ? "At least 6 characters" : "Enter your password"} required autoComplete={mode === "login" ? "current-password" : "new-password"} /></label>}
          {mode === "signup" && <label>Confirm password<input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter your password" required autoComplete="new-password" /></label>}
          {error && <p className="auth-message error-message" role="alert">{error}</p>}
          {message && <p className="auth-message success-message" role="status">{message}</p>}
          <button className="primary-button auth-submit" type="submit">{mode === "login" ? "Log in" : mode === "signup" ? "Create account" : "Find account"} <span>→</span></button>
        </form>
        {mode === "login" && <button className="auth-text-link" onClick={() => { setMode("forgot"); setError(""); setMessage(""); }}>Forgot password?</button>}
        <div className="auth-switch">
          {mode === "login" ? <>Don't have an account? <button onClick={() => { setMode("signup"); setError(""); setMessage(""); }}>Sign up</button></> :
           mode === "signup" ? <>Already have an account? <button onClick={() => { setMode("login"); setError(""); setMessage(""); }}>Log in</button></> :
           <>Remember your password? <button onClick={() => { setMode("login"); setError(""); setMessage(""); }}>Back to login</button></>}
        </div>
        <p className="auth-note">Demo account data is saved in this browser only. This project does not yet use a secure server or database for accounts.</p>
      </section>
      <aside className="auth-art-panel">
        <div className="auth-art-image"><img src="https://images.unsplash.com/photo-1567105791900-f3998208b3e3?auto=format&fit=crop&w=1200&q=85" alt="A reader in a real library among bookshelves" /></div>
        <div className="auth-quote"><span>✧ STORYNEST</span><h2>Every story<br/>opens a <em>new world.</em></h2><p>Read a little. Dream a lot.</p></div>
      </aside>
    </main>
  );
}
export default function App() {
  const pageFromPath = () => {
    if (window.location.hash === "#/library") return "library";
    if (window.location.hash === "#/about") return "about";
    return "home";
  };
  const [currentPage, setCurrentPage] = useState(pageFromPath);
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("storynest-session") || "null"); }
    catch { return null; }
  });
  const [darkMode, setDarkMode] = useState(false);
  const [activeStory, setActiveStory] = useState(null);
  const [fontScale, setFontScale] = useState(17);
  const [favoriteCount, setFavoriteCount] = useState(() => {
    try { return JSON.parse(localStorage.getItem("storynest-favorites") || "[]").length; }
    catch { return 0; }
  });

  useEffect(() => {
    function syncPage() {
      setCurrentPage(pageFromPath());
    }
    window.addEventListener("popstate", syncPage);
    window.addEventListener("hashchange", syncPage);
    return () => {
      window.removeEventListener("popstate", syncPage);
      window.removeEventListener("hashchange", syncPage);
    };
  }, []);

  function navigate(page, event) {
    if (event && (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    if (event) event.preventDefault();
    const hash = page === "library" ? "#/library" : page === "about" ? "#/about" : "#home";
    if (window.location.hash !== hash) window.history.pushState({}, "", `${baseUrl}${hash}`);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function refreshSavedCount() {
    try { setFavoriteCount(JSON.parse(localStorage.getItem("storynest-favorites") || "[]").length); }
    catch { setFavoriteCount(0); }
  }

  function logout() {
    localStorage.removeItem("storynest-session");
    setUser(null);
    setActiveStory(null);
  }

  if (!user) return <AuthScreen onLogin={setUser} />;

  return (
    <div className={`app-shell ${darkMode ? "dark-mode" : ""}`}>
      <Header darkMode={darkMode} onToggleTheme={() => setDarkMode((current) => !current)} favoriteCount={favoriteCount} onLogout={logout} user={user} currentPage={currentPage} onNavigate={navigate} />
      <main>
        {currentPage === "home" && <>
          <Hero totalStories={stories.length} onExplore={() => navigate("library")} />
          <div className="language-banner">
            <div><span className="banner-icon">✦</span><span><b>Three languages, one reading place</b><small>Choose the language that feels like home.</small></span></div>
            <div className="banner-languages"><span>EN</span><span>CEB</span><span>FIL</span></div>
          </div>
        </>}
        {currentPage === "library" && <Library onFavoriteCountChange={setFavoriteCount} onOpen={(story) => { setActiveStory(story); refreshSavedCount(); }} />}
        {currentPage === "about" && <AboutSection />}
      </main>
      <Footer onNavigate={navigate} />
      <ReaderModal story={activeStory} onClose={() => { setActiveStory(null); refreshSavedCount(); }} onMarkRead={() => { setActiveStory(null); }} isRead={true} fontScale={fontScale} onFontScale={setFontScale} />
    </div>
  );
}
