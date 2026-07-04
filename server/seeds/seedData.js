const mongoose = require('mongoose');
require('dotenv').config();
const User = require('../models/User');

const employees = [
  {
    firstName: "Arjun",
    email: "e@e.com",
    password: "123",
    role: "employee",
    tasks: [
      {
        taskTitle: "Update website",
        taskDescription: "Revamp the homepage design",
        taskDate: new Date("2024-10-12"),
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Client meeting",
        taskDescription: "Discuss project requirements",
        taskDate: new Date("2024-10-10"),
        category: "Meeting",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Fix bugs",
        taskDescription: "Resolve bugs reported in issue tracker",
        taskDate: new Date("2024-10-14"),
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    firstName: "Sneha",
    email: "employee2@example.com",
    password: "123",
    role: "employee",
    tasks: [
      {
        taskTitle: "Database optimization",
        taskDescription: "Optimize queries for better performance",
        taskDate: new Date("2024-10-11"),
        category: "Database",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Design new feature",
        taskDescription: "Create mockups for the new feature",
        taskDate: new Date("2024-10-09"),
        category: "Design",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    firstName: "Ravi",
    email: "employee3@example.com",
    password: "123",
    role: "employee",
    tasks: [
      {
        taskTitle: "Prepare presentation",
        taskDescription: "Prepare slides for upcoming client presentation",
        taskDate: new Date("2024-10-13"),
        category: "Presentation",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Code review",
        taskDescription: "Review the codebase for optimization",
        taskDate: new Date("2024-10-12"),
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Testing",
        taskDescription: "Test the latest build for bugs",
        taskDate: new Date("2024-10-08"),
        category: "QA",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    firstName: "Priya",
    email: "employee4@example.com",
    password: "123",
    role: "employee",
    tasks: [
      {
        taskTitle: "Write documentation",
        taskDescription: "Update the project documentation",
        taskDate: new Date("2024-10-13"),
        category: "Documentation",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Set up CI/CD",
        taskDescription: "Implement continuous integration pipeline",
        taskDate: new Date("2024-10-11"),
        category: "DevOps",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    firstName: "Karan",
    email: "employee5@example.com",
    password: "123",
    role: "employee",
    tasks: [
      {
        taskTitle: "UI redesign",
        taskDescription: "Redesign the user interface for better UX",
        taskDate: new Date("2024-10-14"),
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Deploy new build",
        taskDescription: "Deploy the latest build to production",
        taskDate: new Date("2024-10-09"),
        category: "DevOps",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Client feedback",
        taskDescription: "Gather feedback from clients after product launch",
        taskDate: new Date("2024-10-12"),
        category: "Support",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  }
];

const admin = {
  firstName: "Admin",
  email: "admin@me.com",
  password: "123",
  role: "admin",
  tasks: []
};

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);

    console.log('✓ Connected to MongoDB\n');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    console.log('✓ Existing data cleared\n');

    // Insert admin
    console.log('👤 Creating admin user...');
    const adminUser = await User.create(admin);
    console.log(`✓ Admin created: ${admin.email} (ID: ${adminUser._id})\n`);

    // Insert employees
    console.log('👥 Creating employees and tasks...');
    for (const employee of employees) {
      const emp = await User.create(employee);
      console.log(`✓ Employee created: ${employee.firstName} (${employee.email}) - ID: ${emp._id}`);
      console.log(`  └─ ${employee.tasks.length} tasks created`);
    }

    console.log('\n✅ Database seeded successfully!\n');
    console.log('📊 Summary:');
    console.log('   - 1 Admin user');
    console.log(`   - ${employees.length} Employees`);
    console.log(`   - ${employees.reduce((sum, emp) => sum + emp.tasks.length, 0)} Tasks\n`);
    console.log('🔐 Login credentials:');
    console.log('   Admin:    admin@me.com / 123');
    console.log('   Employee: e@e.com / 123\n');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    await mongoose.connection.close();
    console.log('🎉 Seeding complete! Database connection closed.');
  }
}

// Run seed
seedDatabase()
  .then(() => {
    process.exit(0);
  })
  .catch((error) => {
    console.error('Failed to seed database:', error);
    process.exit(1);
  });
