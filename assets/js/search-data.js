// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Publications in reverse chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "A collection of ongoing projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Short bio below for the long CV download the pdf.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Courses I have taught or assisted in.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-presented-invariant-representations-with-stochastically-quantized-neural-networks-at-aaai-2023",
          title: 'Presented Invariant Representations with Stochastically Quantized Neural Networks at AAAI 2023.',
          description: "",
          section: "News",},{id: "news-data-flow-in-the-mu3e-daq-is-published-in-ieee-transactions-on-nuclear-science",
          title: 'Data Flow in the Mu3e DAQ is published in IEEE Transactions on Nuclear...',
          description: "",
          section: "News",},{id: "news-chaired-the-first-workshop-on-machine-learning-law-and-society-lasoml-at-ecml-pkdd-2023",
          title: 'Chaired the first Workshop on Machine Learning, Law and Society (LaSoML) at ECML-PKDD...',
          description: "",
          section: "News",},{id: "news-joined-the-group-of-prof-rainer-wallny-at-eth-zurich-as-a-scientific-assistant-working-on-mu3e-and-cms",
          title: 'Joined the group of Prof. Rainer Wallny at ETH Zurich as a scientific...',
          description: "",
          section: "News",},{id: "news-program-chair-of-the-3rd-european-workshop-on-algorithmic-fairness-ewaf-2024-in-mainz",
          title: 'Program chair of the 3rd European Workshop on Algorithmic Fairness (EWAF 2024) in...',
          description: "",
          section: "News",},{id: "news-mortar-board-completed-my-phd-at-jgu-mainz-the-thesis-data-flow-in-the-mu3e-data-acquisition-system-is-online",
          title: ':mortar_board: Completed my PhD at JGU Mainz. The thesis Data Flow in the...',
          description: "",
          section: "News",},{id: "news-tada-started-as-a-postdoctoral-researcher-at-eth-zurich",
          title: ':tada: Started as a postdoctoral researcher at ETH Zurich.',
          description: "",
          section: "News",},{id: "news-presented-predicting-nox-emissions-in-biochar-production-plants-at-the-neurips-2024-climate-change-ai-workshop-and-gave-an-invited-talk-on-si-pixel-μsr-at-triumf-vancouver",
          title: 'Presented Predicting NOx emissions in biochar production plants at the NeurIPS 2024 Climate...',
          description: "",
          section: "News",},{id: "news-talk-on-new-frontiers-in-muon-spin-spectroscopy-using-si-pixel-detectors-at-the-vienna-conference-on-instrumentation",
          title: 'Talk on New Frontiers in Muon-Spin Spectroscopy Using Si-Pixel Detectors at the Vienna...',
          description: "",
          section: "News",},{id: "news-new-frontiers-in-muon-spin-spectroscopy-using-si-pixel-detectors-on-arxiv-now-published-in-nim-a",
          title: 'New frontiers in muon-spin spectroscopy using Si-pixel detectors on arXiv, now published in...',
          description: "",
          section: "News",},{id: "news-co-chair-of-the-fast-machine-learning-for-science-conference-2025",
          title: 'Co-chair of the Fast Machine Learning for Science Conference 2025.',
          description: "",
          section: "News",},{id: "news-invited-talks-on-the-status-of-mu3e-at-the-18th-international-workshop-on-tau-lepton-physics-marseille-and-on-streaming-daq-at-psi-at-the-streaming-readout-workshop-sro-xiii",
          title: 'Invited talks on the status of Mu3e at the 18th International Workshop on...',
          description: "",
          section: "News",},{id: "news-advanced-muon-spin-spectroscopy-with-high-lateral-resolution-using-si-pixel-detectors-is-published-in-physical-review-research",
          title: 'Advanced muon-spin spectroscopy with high lateral resolution using Si-pixel detectors is published in...',
          description: "",
          section: "News",},{id: "news-new-preprint-on-high-resolution-timing-for-vertex-reconstructed-μsr-with-plastic-scintillators-and-mutrig-now-in-nim-a",
          title: 'New preprint on high-resolution timing for vertex-reconstructed μSR with plastic scintillators and MuTRiG,...',
          description: "",
          section: "News",},{id: "news-new-preprint-in-pixel-response-of-the-mupix11-sensor-measured-with-a-microfocus-x-ray-beam-at-diamond-light-source",
          title: 'New preprint: in-pixel response of the MuPix11 sensor measured with a microfocus X-ray...',
          description: "",
          section: "News",},{id: "news-talk-on-a-real-time-daq-system-for-muon-spin-spectroscopy-and-an-hls4ml-tutorial-at-the-25th-ieee-real-time-conference",
          title: 'Talk on a real-time DAQ system for muon-spin spectroscopy and an hls4ml tutorial...',
          description: "",
          section: "News",},{id: "news-trophy-awarded-a-yig-prep-pro-fellowship-by-the-karlsruhe-institute-of-technology",
          title: ':trophy: Awarded a YIG-Prep Pro Fellowship by the Karlsruhe Institute of Technology.',
          description: "",
          section: "News",},{id: "projects-cms",
          title: 'CMS',
          description: "Machine-learning based anomaly detection and real-time trigger pipelines for the CMS experiment at CERN.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cms/";
            },},{id: "projects-countermate",
          title: 'CounterMate',
          description: "minimalist counter app",
          section: "Projects",handler: () => {
              window.location.href = "/projects/countermate/";
            },},{id: "projects-mu3e",
          title: 'Mu3e',
          description: "Searching for the lepton-flavour-violating decay μ⁺ → e⁺e⁺e⁻ at the Paul Scherrer Institute.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/mu3e/";
            },},{id: "projects-musip",
          title: 'MuSiP',
          description: "Muon-spin spectroscopy (μSR) with sub-millimetre lateral resolution using silicon pixel detectors.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/musip/";
            },},{id: "projects-pioneer",
          title: 'PIONEER',
          description: "A next-generation rare pion decay experiment at PSI, testing lepton flavour universality and CKM unitarity.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/pioneer/";
            },},{id: "projects-qkerasv3",
          title: 'QKerasV3',
          description: "Quantization-aware training for Keras 3 on the JAX, PyTorch and TensorFlow backends.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/qkerasv3/";
            },},{id: "projects-qlearn",
          title: 'qlearn',
          description: "Quantization-aware scikit-learn models with bit-exact C, HLS and VHDL export and a hardware-aware AutoML search.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/qlearn/";
            },},{id: "projects-qonnx",
          title: 'QONNX',
          description: "Arbitrary-precision quantized neural networks in ONNX.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/qonnx/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%6B%6F%65%70%70@%70%68%79%73.%65%74%68%7A.%63%68", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/makoeppel", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/marius-köppel-b0a2b915b", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=c2vuHcsAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
