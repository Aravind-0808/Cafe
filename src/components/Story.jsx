import React, { useState } from 'react';
import Stories from './Stories';
import ScrollReveal from './ScrollReveal';
import { Search, Calendar, Clock, User, X, MessageSquare, Heart } from 'lucide-react';

const BLOG_POSTS = [
  {
    id: 'volcanic-ascent',
    title: 'The Volcanic Ascent: Sourcing at 2,200 Meters',
    excerpt: 'Deep dive into the volcanic soil properties and high-altitude micro-climates that shape the profile of premium organic cherries.',
    category: 'Sourcing',
    date: 'May 18, 2026',
    author: 'Elena Rostova (Sourcing Lead)',
    readTime: '6 min read',
    image: '/assets/cafe_interior.png',
    likes: 142,
    commentsCount: 18,
    content: `
      Sourcing exceptional coffee is not just a journey of miles—it is a climb of altitude. At 2,200 meters above sea level in the volcanic highlands, the air is thin, the mornings are draped in dense mist, and the soil is rich with ancient mineral ash. These conditions create the ultimate crucible for specialty Arabica cherries.
      
      ### Why Altitude Matters
      At extreme heights, the development cycle of the coffee cherry slows down dramatically. This extended maturation period allows the plant to transfer complex organic sugars and mineral compounds into the seed. The result is a denser, harder bean packed with deep acidity, floral jasmines, and citrus flavor profiles that are completely absent in low-altitude crops.
      
      ### Volcanic Ash Chemistry
      The highlands soil is heavily loaded with potassium, calcium, and magnesium. This ash acts as a natural sponge, absorbing rainwater and keeping the root structures nourished through warm afternoons. It eliminates the need for synthetic chemical boosters, yielding a crop that is 100% organic by heritage, not just label.
      
      ### The Harvest Legacy
      Every bean in our Volcanic batch is hand-harvested. Sourcing micro-lots means working directly with families who have spent three generations reading the maturity of a coffee cherry by its deep crimson tone. It is a slow, grueling process, but excellence has never known shortcuts.
    `,
    comments: [
      { user: 'Marcus K.', text: 'This volcanic batch is incredibly bright! You can taste the jasmine notes instantly.' },
      { user: 'Sarah L.', text: 'Fascinating details. Hand-picking really makes a huge difference in the final cup.' }
    ]
  },
  {
    id: 'rate-of-rise',
    title: 'Rate of Rise: The Mathematics of Roast Profiles',
    excerpt: 'How we track roasting telemetry at a millisecond frequency to trigger the first crack and caramelize organic sugars.',
    category: 'Roasting',
    date: 'May 12, 2026',
    author: 'Devon Carter (Master Roaster)',
    readTime: '8 min read',
    image: '/assets/coffee_brewing.png',
    likes: 98,
    commentsCount: 12,
    content: `
      Inside the micro-roaster drum, coffee beans undergo a violent, beautiful transformation. Over a span of twelve minutes, a green seed changes into a roasted bean. At Aroma & Co., we do not roast by sight or smell alone—we manage the rate of rise (RoR) through mathematical telemetry.
      
      ### What is Rate of Rise?
      RoR measures the speed at which the internal temperature of the coffee beans increases over time. If the beans heat up too quickly, the outer skin scorches while the core remains underdeveloped and sour. If they heat up too slowly, the coffee "bakes," losing its volatile aroma compounds.
      
      ### The Symmetrical Curve
      Our drum charge temperature sits at 198°C. Once the beans enter the drum, the temperature drops rapidly to what we call the "turning point." From there, we map a progressive, decaying RoR curve. We track drum speed (52 RPM) and heat application at a millisecond frequency to maintain a smooth thermodynamic flow.
      
      ### The First Crack Caramelization
      At approximately 9 minutes, the moisture inside the bean turns to steam, fracturing the cellulose walls with a loud "crack." This is the first crack. In this short post-crack window, complex sugars melt and caramelize, releasing dark cocoa, caramel, and hazelnut molecules. We terminate the roast precisely at 11:42 to lock in these sensory assets.
    `,
    comments: [
      { user: 'CoffeeTech', text: 'Tracking RoR with high-end telemetry is the gold standard. Excellent writeup!' },
      { user: 'Liam B.', text: '11:42 is a very precise roast window. The chocolate notes are outstanding.' }
    ]
  },
  {
    id: 'tds-precision',
    title: 'The 50 TDS Formula: Master Hydro-Extraction',
    excerpt: 'Explore the chemical water filters, ppm limits, and temperature accuracies needed to achieve a 1.38% extraction strength.',
    category: 'Brewing',
    date: 'May 06, 2026',
    author: 'Clara Jenkins (Brew Lab Lead)',
    readTime: '5 min read',
    image: '/assets/coffee_brewing.png',
    likes: 115,
    commentsCount: 22,
    content: `
      Coffee is 98% water. When a cup of coffee tastes flat, bitter, or hollow, it is rarely the fault of the bean alone—it is almost always the extraction chemistry of the water. In our brewing laboratories, we treat water as a solvent that must be mathematically tuned.
      
      ### Total Dissolved Solids (TDS)
      Standard tap water is loaded with chlorine, heavy calcium, and alkaline carbonates, pushing TDS upwards of 300 ppm. This crowded water has no room to absorb the coffee oils. Conversely, pure distilled water has 0 TDS, which over-extracts and pulls out harsh organic acids.
      
      ### The Golden 50 TDS
      Through countless extraction curves, we set our optimal water recipe at 50 TDS. We filter our water using multi-stage reverse osmosis, then re-mineralize it with precise ratios of magnesium and calcium ions. Magnesium catches the volatile fruit compounds, while calcium balances the chocolate and nut tones.
      
      ### Brewing at 93.8°C
      Extracting under 9-bar pressure bars requires stable heat. We brew at an exact 93.8°C, with a flow velocity of 2.2 ml/s. This yields a net TDS extraction strength of 1.38% inside the cup, ensuring every cup is dense, velvety, and sweet.
    `,
    comments: [
      { user: 'Barista_HQ', text: 'I tried adjusting my home TDS down to 50 ppm, and the clarity of flavor blew me away!' },
      { user: 'Nina F.', text: 'Water chemistry is so overlooked. Thanks for explaining this so clearly!' }
    ]
  },
  {
    id: 'direct-trade-lifecycle',
    title: 'Direct Trade: Sustaining the Highlands Lifecycle',
    excerpt: 'How our net-zero solar drum roasters and transparent direct-trade premium support micro-lot growers in Sumatra and Ethiopia.',
    category: 'Sustainability',
    date: 'Apr 28, 2026',
    author: 'Liam Vance (Sustainability Dir.)',
    readTime: '7 min read',
    image: '/assets/cafe_interior.png',
    likes: 189,
    commentsCount: 30,
    content: `
      Luxury in craftsmanship is empty if it is built on ecological decay. At Aroma & Co., we operate on a direct-trade model that links your morning cup directly with the families who cultivate the soil. Sourcing ethically is not a compliance metric—it is the cornerstone of our roastery.
      
      ### Breaking the Broker Chain
      Traditional coffee trading relies on intermediate brokers who squeeze margins, leaving micro-lot farmers with pennies. We trade directly. We pay our growers **45% above fair-trade base prices**, securing exclusive access to their top SCAA specialty crops while funding local school projects and soil regeneration reserves.
      
      ### Net-Zero Solar Roasting
      Roasting coffee requires heavy energy. To maintain our carbon-neutral promise, our main roastery labs operate completely on solar drum heaters. By utilizing thermal recovery cylinders, we catch emitted drum gases and recycle them, bringing our net carbon footprint to absolute zero.
      
      ### 100% Transparent Farms
      Every bag of roasted coffee we mail out has a QR code linked to our public ledger. You can trace the harvest coordinates, checkout the SCAA score sheets, see exactly what rate the farming micro-lot was paid, and verify the transaction. That is real luxury.
    `,
    comments: [
      { user: 'EcoWarrior', text: 'Paying 45% above fair trade is true direct trade. This is how all coffee companies should operate.' },
      { user: 'Amelia S.', text: 'I love scanning the QR code and seeing the Sumatran farm coordinates. Inspiring transparency!' }
    ]
  }
];

export default function Story() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState(null);
  
  // Comments input state
  const [commentInput, setCommentInput] = useState('');
  const [likesCount, setLikesCount] = useState({});

  const categories = ['All', 'Sourcing', 'Roasting', 'Brewing', 'Sustainability'];

  // Filter and search blog posts
  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleLike = (articleId, e) => {
    e.stopPropagation();
    setLikesCount(prev => ({
      ...prev,
      [articleId]: (prev[articleId] || BLOG_POSTS.find(p => p.id === articleId).likes) + 1
    }));
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentInput.trim() || !activeArticle) return;
    
    activeArticle.comments.unshift({
      user: 'You',
      text: commentInput.trim()
    });

    setCommentInput('');
  };

  return (
    <div className="story-page-section">
      {/* 1. Heritage Overview Section */}
      <Stories />

      {/* 2. Interactive Blog Hub */}
      <section className="roastery-blog-section">
        <div className="container">
          <div className="section-header">
            <ScrollReveal animation="fade-up">
              <span className="section-subtitle">Gourmet Laboratory Logs</span>
              <h2 className="section-title">The Roastery Chronicles</h2>
            </ScrollReveal>
          </div>

          {/* Search and Filter Row */}
          <div className="blog-search-filter-panel glass-panel">
            <div className="search-bar-wrapper">
              <Search className="search-icon" size={18} />
              <input 
                type="text" 
                placeholder="Search volcanic ash, RoR curves, ppm water..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="blog-search-input"
              />
              {searchQuery && (
                <button className="search-clear" onClick={() => setSearchQuery('')}>
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="blog-category-filters">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`blog-filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Blog Cards Grid */}
          {filteredPosts.length === 0 ? (
            <div className="blog-empty-state glass-panel">
              <Search size={32} className="empty-search-icon" />
              <p>No journal entries match your search query. Try searching for "volcanic", "TDS", or "RoR".</p>
            </div>
          ) : (
            <div className="blog-cards-grid">
              {filteredPosts.map((post, idx) => (
                <ScrollReveal key={post.id} animation="fade-up" delay={idx * 100}>
                  <div 
                    className="blog-card glass-panel" 
                    onClick={() => setActiveArticle(post)}
                  >
                    <div className="blog-card-img-wrapper">
                      <img src={post.image} alt={post.title} className="blog-card-img" />
                      <span className="blog-card-category-badge">{post.category}</span>
                    </div>

                    <div className="blog-card-body">
                      <div className="blog-card-meta">
                        <span><Calendar size={12} /> {post.date}</span>
                        <span><Clock size={12} /> {post.readTime}</span>
                      </div>
                      
                      <h3 className="blog-card-title">{post.title}</h3>
                      <p className="blog-card-excerpt">{post.excerpt}</p>
                      
                      <div className="blog-card-footer">
                        <div className="blog-author-row">
                          <User size={12} className="logo-gold" />
                          <span>{post.author.split(' ')[0]}</span>
                        </div>

                        <div className="blog-card-actions">
                          <button 
                            className="blog-card-action-btn"
                            onClick={(e) => handleLike(post.id, e)}
                          >
                            <Heart size={14} className="like-icon" />
                            <span>{likesCount[post.id] || post.likes}</span>
                          </button>
                          <div className="blog-card-action-btn">
                            <MessageSquare size={14} />
                            <span>{post.comments.length}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Sliding Glassmorphic Blog Reading Drawer Overlay */}
      {activeArticle && (
        <div className="blog-drawer-backdrop" onClick={() => setActiveArticle(null)}>
          <div className="blog-drawer glass-panel" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="blog-drawer-header">
              <span className="blog-drawer-cat-badge">{activeArticle.category}</span>
              <button className="blog-drawer-close" onClick={() => setActiveArticle(null)}>
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Article Body */}
            <div className="blog-drawer-body">
              <h2 className="article-title">{activeArticle.title}</h2>
              
              <div className="article-meta-row">
                <div className="author-badge">
                  <User size={14} className="logo-gold" />
                  <span>By {activeArticle.author}</span>
                </div>
                <div className="meta-time">
                  <span><Calendar size={12} /> {activeArticle.date}</span>
                  <span><Clock size={12} /> {activeArticle.readTime}</span>
                </div>
              </div>

              <img src={activeArticle.image} alt={activeArticle.title} className="article-banner-img" />

              {/* Formatted Content Body */}
              <div className="article-markup-content">
                {activeArticle.content.split('\n\n').map((paragraph, pIdx) => {
                  const cleanP = paragraph.trim();
                  if (cleanP.startsWith('###')) {
                    return <h3 key={pIdx}>{cleanP.replace('###', '')}</h3>;
                  }
                  if (cleanP.startsWith('-')) {
                    return (
                      <ul key={pIdx}>
                        {cleanP.split('\n').map((li, lIdx) => (
                          <li key={lIdx}>{li.replace('-', '').trim()}</li>
                        ))}
                      </ul>
                    );
                  }
                  return <p key={pIdx}>{cleanP}</p>;
                })}
              </div>

              <div className="article-divider"></div>

              {/* Comments Section */}
              <div className="blog-comments-section">
                <h3>Discussion ({activeArticle.comments.length})</h3>
                
                {/* Comment Input */}
                <form className="comment-submit-form" onSubmit={handleAddComment}>
                  <textarea
                    placeholder="Contribute to the roasting debate..."
                    required
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    className="comment-input-area"
                  ></textarea>
                  <button type="submit" className="btn btn-primary comment-submit-btn">
                    Post Comment
                  </button>
                </form>

                {/* Comments List */}
                <div className="comments-list-wrapper">
                  {activeArticle.comments.map((c, cIdx) => (
                    <div key={cIdx} className="comment-bubble">
                      <div className="comment-user-row">
                        <div className="comment-avatar">
                          {c.user.slice(0, 2).toUpperCase()}
                        </div>
                        <span className="comment-user-name">{c.user}</span>
                      </div>
                      <p className="comment-text">{c.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
