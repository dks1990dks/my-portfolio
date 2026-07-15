export const projects = [
  {
    id: 1,
    slug: "ecommerce-saas",
    title: "E-commerce SaaS",
    category: "SaaS",
    images: [
      `${import.meta.env.BASE_URL}storePage.png`,
      `${import.meta.env.BASE_URL}adminDashboard.png`,
      `${import.meta.env.BASE_URL}productPage.png`,  
      `${import.meta.env.BASE_URL}productDetailPage.png`,
      `${import.meta.env.BASE_URL}categoryPage.png`,
      `${import.meta.env.BASE_URL}loginPage.png`,
      `${import.meta.env.BASE_URL}storeSettingsPage.png`,
    ],
    description:
      "Designed and developed a full-stack multi-tenant e-commerce SaaS platform that enables retailers to create their own branded online product catalog without any coding. Each registered business receives a dedicated storefront with a unique URL, allowing them to showcase products, manage inventory, and receive customer inquiries through WhatsApp.",
    usage: [
      "Navigate to the Live Demo and register a new vendor account or use test credentials.",
      "Go to 'Store Settings' to configure your custom storefront branding, domain layout, and payment options.",
      "Head over to the 'Products' tab and use the new multi-image creator to list your inventory with high-res galleries.",
      "Create custom product collections in 'Categories' to help buyers quickly browse your dynamic shop frontend.",
      "Track incoming sales performance, top buyers, and revenue analytics directly from your interactive central 'Admin Dashboard'."
    ],
    keyFeatures: [
      "Secure user authentication with JWT-based login and registration.",
      "Automatic store creation during merchant registration.",
      "Multi-tenant architecture ensuring complete data isolation for each business.",
      "Dynamic store management with logo, banner, contact information, and branding.",
      "Category and product management with image uploads.",
      "Dynamic custom product fields to support different business requirements (e.g., Fabric, Size, Color, Price).",
      "Public storefront with SEO-friendly URLs and responsive design.",
      "Product detail pages featuring image galleries, related products, and custom specifications.",
      "Social media sharing for products across WhatsApp, Facebook, Telegram, and other platforms.",
      "One-click WhatsApp inquiry integration to generate customer leads.",
      "Dashboard analytics including store views, product views, top-performing products, and business insights.",
      "RESTful API architecture with secure authentication and MongoDB data storage."
    ],
    technologies: [
      "React",
      "Vite",
      "React Router",
      "Axios",
      "Tailwind",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],
    github: "https://github.com/dks1990dks/mvpstore",
    live: "https://dks1990dks.github.io/mvpstore/#/register",
    featured: true,
  },
  {
    id: 2,
    slug: "Dispatch-dashboard",
    title: "Order Tracking & Dispatch Dashboard",
    category: "Dashboard",
    images: [
      `${import.meta.env.BASE_URL}dispatchdashboard.png`,
      `${import.meta.env.BASE_URL}dispatchdashboard1.png`,
      `${import.meta.env.BASE_URL}dispatchdashboard2.png`
    ],
    description:
      "A powerful Excel-based dashboard to track orders, manage dispatches, calculate balance quantity, and export professional reports in seconds. ✔ Ready-to-use Order Tracking Dashboard   ✔ Excel upload system   ✔ Multi-dispatch tracking logic   ✔ Auto balance quantity calculation   ✔ Status tracking (Completed / Partial / Pending)   ✔ Export to Excel & PDF reports   ✔ Clean professional UI   ✔ Sample Excel template   ✔ Lifetime access.",
    usage: [
      "Click “Import XLSX”.",
      "Upload your dispatch/order Excel file.",
      "Search by:Buyer Name, Order Number,Click Apply View",
      "Understand Order Status : - Completed → Fully dispatched, Partial → Partially dispatched, Pending → Not dispatched",
      "Export Reports : - Download: Excel Report, PDF Report"
    ],
    technologies: [
      "React",
      "Chart.js",
      "API"
    ],
    github: "#",
    live: "https://dispatch-dashboard-pro-demo-version.netlify.app/",
  },
  {
    id: 3,
    slug: "trading-dashboard",
    title: "Trading Dashboard",
    category: "Dashboard",
    images: [
      `${import.meta.env.BASE_URL}tradingdashboard.png`
    ],
    description:
      "Live stock market dashboard with charts.",
    usage: [
      "Launch the dashboard to automatically initialize real-time web socket connections.",
      "Use the search search bar at the top to filter specific stock tickers, crypto pairs, or commodities.",
      "Toggle between line, bar, and candlestick chart variants to perform quick technical analysis layout reviews."
    ],
    technologies: [
      "React",
      "Chart.js",
      "API"
    ],
    github: "#",
    live: "#",
  },
  {
    id: 4,
    slug: "school-lms",
    title: "School LMS",
    category: "Education",
    images: [
      `${import.meta.env.BASE_URL}loginPage.png`
    ],
    description:
      "Learning management system for schools.",
    usage: [
      "Log in using 'teacher_demo' or 'student_demo' configurations to preview unique role-based dashboards.",
      "As a teacher, use the assignment panel to publish homework sets, grading metrics, or lecture media.",
      "As a student, navigate the sidebar calendar to view pending curriculum items and submit document attachments."
    ],
    technologies: [
      "React",
      "Node.js",
      "MongoDB"
    ],
    github: "#",
    live: "#",
  }
];