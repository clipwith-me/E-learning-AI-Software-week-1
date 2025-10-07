// Course Data
const coursesData = [
    {
        id: 1,
        title: "Web Development Fundamentals",
        description: "Learn HTML, CSS, and JavaScript from scratch. Build your first website and understand the core concepts of web development.",
        instructor: "John Smith",
        duration: "8 weeks",
        level: "Beginner",
        lessons: [
            { id: 1, title: "Introduction to HTML", duration: "45 min", completed: false },
            { id: 2, title: "CSS Styling Basics", duration: "60 min", completed: false },
            { id: 3, title: "JavaScript Fundamentals", duration: "90 min", completed: false },
            { id: 4, title: "Building Your First Website", duration: "120 min", completed: false },
            { id: 5, title: "Responsive Design Principles", duration: "75 min", completed: false }
        ],
        completed: false
    },
    {
        id: 2,
        title: "Python Programming",
        description: "Master Python programming language. Learn data structures, algorithms, and build real-world applications.",
        instructor: "Sarah Johnson",
        duration: "10 weeks",
        level: "Intermediate",
        lessons: [
            { id: 1, title: "Python Basics & Syntax", duration: "50 min", completed: false },
            { id: 2, title: "Data Structures in Python", duration: "80 min", completed: false },
            { id: 3, title: "Object-Oriented Programming", duration: "90 min", completed: false },
            { id: 4, title: "File Handling & APIs", duration: "70 min", completed: false },
            { id: 5, title: "Building a Python Project", duration: "120 min", completed: false }
        ],
        completed: false
    },
    {
        id: 3,
        title: "Digital Marketing Mastery",
        description: "Learn SEO, social media marketing, content strategy, and analytics to grow your online presence.",
        instructor: "Michael Chen",
        duration: "6 weeks",
        level: "Beginner",
        lessons: [
            { id: 1, title: "Introduction to Digital Marketing", duration: "40 min", completed: false },
            { id: 2, title: "SEO Fundamentals", duration: "65 min", completed: false },
            { id: 3, title: "Social Media Strategy", duration: "55 min", completed: false },
            { id: 4, title: "Content Marketing", duration: "60 min", completed: false },
            { id: 5, title: "Analytics & Measurement", duration: "50 min", completed: false }
        ],
        completed: false
    },
    {
        id: 4,
        title: "UI/UX Design Principles",
        description: "Create beautiful and user-friendly interfaces. Learn design thinking, wireframing, and prototyping.",
        instructor: "Emily Rodriguez",
        duration: "7 weeks",
        level: "Intermediate",
        lessons: [
            { id: 1, title: "Design Thinking Fundamentals", duration: "45 min", completed: false },
            { id: 2, title: "User Research Methods", duration: "70 min", completed: false },
            { id: 3, title: "Wireframing & Prototyping", duration: "85 min", completed: false },
            { id: 4, title: "Visual Design Principles", duration: "60 min", completed: false },
            { id: 5, title: "Usability Testing", duration: "55 min", completed: false }
        ],
        completed: false
    },
    {
        id: 5,
        title: "Data Science with R",
        description: "Analyze and visualize data using R programming. Learn statistics, data manipulation, and machine learning basics.",
        instructor: "Dr. David Park",
        duration: "12 weeks",
        level: "Advanced",
        lessons: [
            { id: 1, title: "R Programming Basics", duration: "60 min", completed: false },
            { id: 2, title: "Data Manipulation with dplyr", duration: "75 min", completed: false },
            { id: 3, title: "Data Visualization with ggplot2", duration: "80 min", completed: false },
            { id: 4, title: "Statistical Analysis", duration: "90 min", completed: false },
            { id: 5, title: "Introduction to Machine Learning", duration: "100 min", completed: false }
        ],
        completed: false
    },
    {
        id: 6,
        title: "Mobile App Development",
        description: "Build native mobile apps for iOS and Android. Learn React Native and create cross-platform applications.",
        instructor: "Alex Turner",
        duration: "10 weeks",
        level: "Intermediate",
        lessons: [
            { id: 1, title: "React Native Fundamentals", duration: "65 min", completed: false },
            { id: 2, title: "Navigation & Routing", duration: "70 min", completed: false },
            { id: 3, title: "State Management", duration: "80 min", completed: false },
            { id: 4, title: "API Integration", duration: "75 min", completed: false },
            { id: 5, title: "Publishing Your App", duration: "60 min", completed: false }
        ],
        completed: false
    }
];

// Load courses from data (simulating persistence during session)
let courses = JSON.parse(JSON.stringify(coursesData));