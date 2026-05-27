const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Career = require('./models/Career'); // Aapka Career model

dotenv.config();

const careersData = [
    { title: "Frontend Developer", description: "Creates the visual and interactive elements of web applications.", topSkills: ["React", "CSS", "JavaScript", "HTML"], marketDemand: "High", avgSalary: "₹5L - ₹12L" },
    { title: "Backend Developer", description: "Builds the server-side logic, databases, and APIs.", topSkills: ["Node.js", "Python", "Java", "SQL"], marketDemand: "High", avgSalary: "₹6L - ₹15L" },
    { title: "Full Stack (MERN) Developer", description: "Handles both frontend and backend development using MongoDB, Express, React, and Node.", topSkills: ["MERN Stack", "API Design", "Database Management"], marketDemand: "High", avgSalary: "₹8L - ₹18L" },
    { title: "DevOps Engineer", description: "Bridges development and operations to automate and deploy code.", topSkills: ["Docker", "Kubernetes", "CI/CD", "AWS"], marketDemand: "High", avgSalary: "₹10L - ₹25L" },
    { title: "Cloud Architect", description: "Designs and manages scalable cloud infrastructure.", topSkills: ["AWS", "Azure", "System Design", "Networking"], marketDemand: "High", avgSalary: "₹15L - ₹35L" },
    { title: "Data Scientist", description: "Analyzes complex data to help companies make better decisions.", topSkills: ["Python", "Machine Learning", "Statistics", "SQL"], marketDemand: "High", avgSalary: "₹10L - ₹20L" },
    { title: "Machine Learning Engineer", description: "Designs AI models that can learn and make predictions.", topSkills: ["TensorFlow", "PyTorch", "Python", "Mathematics"], marketDemand: "High", avgSalary: "₹12L - ₹28L" },
    { title: "Cyber Security Analyst", description: "Protects IT infrastructure from cyber threats and attacks.", topSkills: ["Network Security", "Cryptography", "Ethical Hacking"], marketDemand: "High", avgSalary: "₹7L - ₹16L" },
    { title: "Penetration Tester", description: "Legally hacks into systems to find and fix vulnerabilities.", topSkills: ["Kali Linux", "Burp Suite", "Exploitation"], marketDemand: "Medium", avgSalary: "₹8L - ₹20L" },
    { title: "UI/UX Designer", description: "Designs digital interfaces focusing on user experience and aesthetics.", topSkills: ["Figma", "Wireframing", "User Research", "Prototyping"], marketDemand: "Medium", avgSalary: "₹6L - ₹14L" },
    { title: "Product Manager", description: "Leads the strategy, development, and success of a tech product.", topSkills: ["Leadership", "Agile", "Roadmapping", "Communication"], marketDemand: "High", avgSalary: "₹15L - ₹30L" },
    { title: "Scrum Master", description: "Facilitates agile development processes and clears roadblocks for teams.", topSkills: ["Agile", "Scrum", "Jira", "Team Management"], marketDemand: "Medium", avgSalary: "₹10L - ₹22L" },
    { title: "QA Automation Engineer", description: "Writes scripts to automatically test software for bugs.", topSkills: ["Selenium", "Cypress", "Python", "Testing"], marketDemand: "High", avgSalary: "₹6L - ₹15L" },
    { title: "Mobile App Developer", description: "Builds applications for iOS and Android devices.", topSkills: ["Flutter", "React Native", "Swift", "Kotlin"], marketDemand: "High", avgSalary: "₹6L - ₹18L" },
    { title: "Game Developer", description: "Creates interactive video games for various platforms.", topSkills: ["Unity", "Unreal Engine", "C#", "C++"], marketDemand: "Medium", avgSalary: "₹5L - ₹15L" },
    { title: "Database Administrator", description: "Maintains, secures, and optimizes database systems.", topSkills: ["MySQL", "PostgreSQL", "Backup/Recovery", "Performance Tuning"], marketDemand: "Medium", avgSalary: "₹8L - ₹18L" },
    { title: "Systems Administrator", description: "Manages and troubleshoots company IT networks and servers.", topSkills: ["Linux", "Windows Server", "Active Directory"], marketDemand: "Medium", avgSalary: "₹5L - ₹12L" },
    { title: "Site Reliability Engineer (SRE)", description: "Ensures software systems are highly available and scalable.", topSkills: ["Monitoring", "Terraform", "Go", "Incident Response"], marketDemand: "High", avgSalary: "₹12L - ₹30L" },
    { title: "Data Engineer", description: "Builds data pipelines to collect and process large amounts of data.", topSkills: ["Spark", "Hadoop", "Python", "SQL"], marketDemand: "High", avgSalary: "₹10L - ₹24L" },
    { title: "Blockchain Developer", description: "Develops decentralized applications and smart contracts.", topSkills: ["Solidity", "Web3.js", "Cryptography", "Ethereum"], marketDemand: "Low", avgSalary: "₹12L - ₹35L" },
    { title: "IoT Solutions Architect", description: "Designs systems connecting physical devices to the internet.", topSkills: ["C++", "Sensors", "MQTT", "Hardware Integration"], marketDemand: "Medium", avgSalary: "₹12L - ₹25L" },
    { title: "Embedded Systems Engineer", description: "Programs software that runs directly on hardware devices.", topSkills: ["C", "C++", "Microcontrollers", "RTOS"], marketDemand: "Medium", avgSalary: "₹6L - ₹18L" },
    { title: "AR/VR Developer", description: "Creates augmented and virtual reality experiences.", topSkills: ["Unity 3D", "C#", "XR Design", "3D Math"], marketDemand: "Low", avgSalary: "₹8L - ₹20L" },
    { title: "Computer Vision Engineer", description: "Builds AI that can 'see' and interpret visual information.", topSkills: ["OpenCV", "Deep Learning", "Python", "Image Processing"], marketDemand: "High", avgSalary: "₹12L - ₹25L" },
    { title: "NLP Engineer", description: "Develops AI models that understand and generate human language.", topSkills: ["Transformers", "Python", "Spacy", "NLTK"], marketDemand: "High", avgSalary: "₹14L - ₹28L" },
    { title: "IT Support Specialist", description: "Provides technical assistance and hardware/software troubleshooting.", topSkills: ["Troubleshooting", "Customer Service", "OS Setup"], marketDemand: "Medium", avgSalary: "₹3L - ₹6L" },
    { title: "Technical Writer", description: "Writes documentation, manuals, and guides for complex software.", topSkills: ["Writing", "Markdown", "API Documentation", "Communication"], marketDemand: "Medium", avgSalary: "₹5L - ₹12L" },
    { title: "Developer Advocate", description: "Acts as a bridge between the company's tech and the developer community.", topSkills: ["Public Speaking", "Coding", "Community Building"], marketDemand: "Medium", avgSalary: "₹10L - ₹25L" },
    { title: "ERP Consultant", description: "Implements and customizes Enterprise Resource Planning software.", topSkills: ["SAP", "Oracle", "Business Processes"], marketDemand: "High", avgSalary: "₹8L - ₹20L" },
    { title: "Salesforce Developer", description: "Builds custom applications on the Salesforce CRM platform.", topSkills: ["Apex", "LWC", "CRM", "SOQL"], marketDemand: "High", avgSalary: "₹8L - ₹22L" },
    { title: "Business Intelligence Analyst", description: "Transforms data into visual dashboards for business insights.", topSkills: ["Tableau", "Power BI", "SQL", "Data Modeling"], marketDemand: "High", avgSalary: "₹7L - ₹16L" },
    { title: "Prompt Engineer", description: "Optimizes inputs for Large Language Models to get specific outputs.", topSkills: ["Generative AI", "Creative Writing", "Logic", "LLMs"], marketDemand: "High", avgSalary: "₹10L - ₹25L" },
    { title: "Cloud Security Engineer", description: "Secures cloud infrastructure from external and internal threats.", topSkills: ["IAM", "Encryption", "AWS Security", "Compliance"], marketDemand: "High", avgSalary: "₹12L - ₹28L" },
    { title: "SOC Analyst", description: "Monitors security logs to detect and respond to cyber incidents in real-time.", topSkills: ["SIEM", "Threat Hunting", "Log Analysis"], marketDemand: "High", avgSalary: "₹6L - ₹14L" },
    { title: "Network Engineer", description: "Sets up, develops, and maintains computer networks within an organization.", topSkills: ["Cisco", "Routing", "Firewalls", "TCP/IP"], marketDemand: "Medium", avgSalary: "₹5L - ₹15L" },
    { title: "Game Designer", description: "Designs the rules, stories, and mechanics of video games.", topSkills: ["Storytelling", "Level Design", "Creativity", "Scripting"], marketDemand: "Medium", avgSalary: "₹6L - ₹14L" },
    { title: "Release Manager", description: "Coordinates the deployment of software updates into production.", topSkills: ["Version Control", "Scheduling", "Risk Management"], marketDemand: "Medium", avgSalary: "₹12L - ₹22L" },
    { title: "Data Architect", description: "Designs the overall blueprint for how data is stored and managed.", topSkills: ["Data Warehousing", "ETL", "System Architecture", "NoSQL"], marketDemand: "High", avgSalary: "₹18L - ₹35L" },
    { title: "Robotics Engineer", description: "Designs and builds software for robotic systems.", topSkills: ["ROS", "C++", "Kinematics", "Hardware Design"], marketDemand: "Medium", avgSalary: "₹10L - ₹22L" },
    { title: "Software Architect", description: "Makes high-level design choices and dictates technical standards.", topSkills: ["Microservices", "Design Patterns", "Leadership", "Scalability"], marketDemand: "High", avgSalary: "₹25L - ₹50L+" }
];

const seedDatabase = async () => {
    try {
        console.log("⏳ Connecting to Database...");
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ Database Connected!");

        console.log("🧹 Clearing old career data...");
        await Career.deleteMany(); // Purana sab saaf kar dega taaki duplicate na ho

        console.log("🚀 Injecting 40+ Careers into the matrix...");
        await Career.insertMany(careersData);
        
        console.log("🎉 SUCCESS: All careers injected successfully!");
        process.exit(); // Script khatam hone par terminal free kar dega
    } catch (error) {
        console.error("❌ ERROR:", error);
        process.exit(1);
    }
};

seedDatabase();