export const projectData = {
  projects: [
    {
      slug: "bazar-dor",
      title: "🛒 বাজার দর · Bazar Dor",
      image: "/projects/bazardor.png",
      subtitle:
        "Daily prices and market-by-market comparisons for essential goods in Bangladesh.",
      shortDescription:
        "A Bengali market price dashboard to explore daily grocery prices, track price changes, and compare prices across markets in Bangladesh.",
      fullOverview:
        "Bazar Dor is a Bengali-language web app for checking daily prices of everyday goods. Users can browse products by category, sort by price, and open a product page to compare minimum, maximum, and average prices across markets, along with today’s change from yesterday. It also supports email, Google, and GitHub sign-in with a profile page.",
      technologies: [
        "Next.js",
        "React",
        "JavaScript",
        "Tailwind CSS",
        "DaisyUI",
        "BetterAuth",
        "MongoDB",
      ],
      featured: true,
      category: "Web Application",
      previewGradient: {
        from: "from-[#FDF2F4]",
        to: "to-[#FCE7F3]",
        badgeBg: "bg-rose-100/70 text-rose-800 border-rose-200",
        accentColor: "#BE185D",
      },
      demoUrl: "https://a7-bazar-dor-wine.vercel.app/",
      githubUrl: "https://github.com/CODERRAHIMA/A7-Bazar-Dor",
      keyFeatures: [
        "📊 Price Trends — Track rising and falling prices.",
        "🛍️ Categories — Browse products and sort by price.",
        "🏪 Market Comparison — Compare minimum, maximum, and average prices.",
        "🔔 Live Price Ticker — Follow product price updates.",
        "🔐 Authentication — Sign up and sign in with email, Google, or GitHub.",
        "👤 Profile Management — Update your name and manage your account.",
      ],
      technicalHighlights: [
        "App Router and server-rendered data fetching: Product and category pages fetch data in async page components, while interactive sorting and session-aware controls are client components.",
        "External API integration: The app uses separate API requests for categories, the product list, category-filtered products, and individual product details.",
        "Derived market statistics: Product details calculate market averages and locate the lowest and highest market prices from the returned market data.",
        "Authentication integration: Better Auth is configured with a MongoDB adapter and Google/GitHub providers.",
        "Bengali-oriented presentation: The layout loads a Bengali font, and UI prices and counts use Bengali locale formatting.",
      ],
      challenges: [
        "Keeping email/password, Google, and GitHub sign-ins consistent with session state across protected pages like the profile.",
        "Turning raw market-level API data into clear comparisons, such as the lowest, highest, and average price for each product.",
        "Displaying Bengali text, prices, and counts correctly while handling products with different units like kg, litre, dozen, and piece.",
        "Keeping product, category, and account screens easy to use on narrow mobile displays.",
      ],
      futureImprovements: [
        "Add search and filters for product name, category, market, and price range.",
        "Add market location selection so users can focus on nearby markets or a chosen division.",
        "Improve error handling for failed API responses, timeouts, and malformed data.",
      ],
    },
    {
      slug: "fitlog",
      title: "Fit Log 🏋️",
      image: "/projects/fitlog.png",
      subtitle: "Your simple strength-training planner.",
      shortDescription:
        "Browse exercises, check instructions and training stats, then add up to five lifts to today's plan. Save other workouts for later; your plans stay in your browser.",
      fullOverview:
        "Fit Log is a responsive strength-training planner built around a curated workout library. Users can explore exercises with details like target muscles, equipment, sets, reps, and calories, then add them to a daily plan or save them for later. The My Plan page lets users sort lists, track totals, and mark workouts as done.",
      technologies: [
        "Next.js",
        "React",
        "JavaScript",
        "Tailwind CSS",
        "DaisyUI",
        "LocalStorage",
      ],
      featured: true,
      category: "web application",
      previewGradient: {
        from: "from-[#FBF7F4]",
        to: "to-[#FBEAEB]",
        badgeBg: "bg-pink-100/70 text-pink-800 border-pink-200",
        accentColor: "#9F1239",
      },
      demoUrl: "https://a6-fit-log.netlify.app/workouts",
      githubUrl: "https://github.com/CODERRAHIMA/A6-Fit-Log",
      keyFeatures: [
        "🏋️ Explore the workout library — Browse a curated collection of strength exercises, with muscle groups, required equipment, difficulty, duration, and other stats at a glance.",
        "📋 Get exercise details — Open a workout for its description, step-by-step instructions, sets and reps, estimated calories, duration, and rating.",
        "📅 Build today's plan — Add exercises to a focused daily workout list, with space for up to five lifts.",
        "🔖 Save workouts for later — Keep a separate saved list so exercises you may want to try remain easy to find.",
        "↕️ Organize your plan — Switch between today's plan and saved workouts, then sort either list by duration, calories, or rating.",
      ],
      technicalHighlights: [
        "Server- and client-side responsibilities: Workout data is fetched in page/component code, while interactive planning controls use client components.",
        "Shared React Context state: A provider exposes the daily and saved lists to components such as the navigation bar, plan page, and workout action buttons.",
        "Responsive UI and feedback: Tailwind and daisyUI classes support responsive layouts, while React Toastify reports actions such as adding, saving, or removing a workout.",
      ],
      challenges: [
        "Restoring the daily and saved workout lists from localStorage, which is not available during server rendering, without overwriting saved data with an empty state.",
        "Preventing duplicate exercises in each list and enforcing the five-workout limit for today’s plan.",
        "Sorting the plan and saved lists by duration, calories, or rating while keeping the totals accurate.",
      ],
      futureImprovements: [
        "Add search and filters for exercise name, muscle group, equipment, and difficulty.",
        "Provide accounts and cloud sync so plans are available across devices.",
        "Add workout history and progress tracking, since marking a workout as done currently removes it from today’s list without keeping a record.",
      ],
    },
    {
      slug: "devstack",
      title: "Dev Stack",
      image: "/projects/devstack.png",
      subtitle:
        "Explore, compare, and assemble the technologies for your next project.",
      shortDescription:
        "A modern web application that helps developers explore, compare, and choose technologies for building their ideal development stack.",
      fullOverview:
        "Dev Stack helps developers explore technologies across frontend, backend, databases, styling, DevOps, and tools. Technologies are shown as cards loaded from a JSON file, and users can add them to a personal stack, remove single items, or clear the whole selection. The interface is fully responsive and built with reusable React components.",
      technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "DaisyUI"],
      featured: true,
      category: "web application",
      previewGradient: {
        from: "from-[#FDF4F5]",
        to: "to-[#F6E6E8]",
        badgeBg: "bg-rose-100/70 text-rose-800 border-rose-200",
        accentColor: "#881337",
      },
      demoUrl: "https://dev-stack-1630.netlify.app/",
      githubUrl: "https://github.com/CODERRAHIMA/A5-Dev-Stack",
      keyFeatures: [
        "🧩 Explore technologies by category and compare different technologies",
        "🛠️ Build a personalized development stack",
        "📱 Fully responsive and modern UI",
      ],
      technicalHighlights: [
        "Component-based design: Navigation, banner, catalog cards, selected-stack cards, and footer are separated into reusable React components.",
        "Promise-based data loading: The app fetches the JSON catalog and uses React’s Suspense boundary and use() API to render it after loading.",
        "Lifted shared state: The selected-stack state is managed at the catalog level and passed down to cards and the selection panel, so those views stay in sync.",
      ],
      challenges: [
        "Keeping the technology cards and the selected-stack panel in sync when a technology is added, removed, or cleared.",
        "Structuring the app into reusable components (navigation, banner, catalog, selected-stack cards, footer) so the code stays easy to maintain.",
        "Making the card catalog and selection panel responsive across mobile, tablet, and desktop screens.",
      ],
      futureImprovements: [
        "Add a real comparison view for selected technologies, with criteria like use cases, learning curve, and ecosystem.",
        "Add search, category filters, and sorting for the technology catalog.",
        "Save the selected stack in localStorage, with options to name, save, or share stacks.",
      ],
    },
  ],
};
