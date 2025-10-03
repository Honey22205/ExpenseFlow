# 💰 ExpenseFlow

**Smart personal expense tracking made simple**

ExpenseFlow is a modern, beautifully designed web application for tracking personal expenses. Built with cutting-edge technologies and designed with user experience in mind, it makes managing your finances both effortless and enjoyable.

![ExpenseFlow Dashboard](https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400&q=80)

## ✨ Features

### 📊 **Comprehensive Dashboard**
- **Real-time Analytics**: Get instant insights into your spending patterns
- **Visual Summaries**: Beautiful charts and metrics showing total spent, expense count, and average spending
- **Category Breakdown**: See exactly where your money goes with detailed category analysis
- **Monthly Trends**: Track your spending patterns across different months

### 💸 **Smart Expense Management**
- **Quick Entry**: Add expenses in seconds with an intuitive form
- **Rich Details**: Include amounts, dates, categories, and notes for complete records
- **Easy Editing**: Update any expense with just a few clicks
- **Instant Deletion**: Remove unwanted entries seamlessly

### 🔍 **Powerful Filtering**
- **Date Ranges**: Filter by custom date ranges or use quick presets (This Month, Last Month, This Year)
- **Category Filters**: Focus on specific spending categories
- **Dynamic Updates**: Real-time filtering without page reloads

### 🎨 **Beautiful Design**
- **Modern UI**: Clean, professional interface inspired by industry leaders like Linear and Notion
- **Responsive Design**: Perfect experience across desktop, tablet, and mobile devices
- **Smooth Animations**: Delightful transitions and hover effects
- **Intuitive Navigation**: Everything is exactly where you'd expect it to be

## 🛠️ Tech Stack

ExpenseFlow is built with modern, production-ready technologies:

### **Frontend**
- ⚛️ **React 19** - Latest React with modern hooks and features
- 🔷 **TypeScript** - Type-safe development for fewer bugs
- 🎨 **Tailwind CSS** - Utility-first CSS for rapid styling
- 🚀 **Vite** - Lightning-fast build tool and dev server
- 🧭 **React Router** - Declarative routing for React

### **Backend**
- 🔥 **Hono** - Fast, lightweight web framework
- 🛡️ **Zod** - TypeScript-first schema validation
- ☁️ **Cloudflare Workers** - Edge computing for global performance
- 🗄️ **Cloudflare D1** - Serverless SQLite database

### **Developer Experience**
- 📦 **NPM** - Package management
- 🔧 **ESLint** - Code linting and formatting
- 🔄 **Hot Reload** - Instant development feedback
- 📱 **Mobile-First** - Responsive design principles

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- NPM or Yarn
- Cloudflare account (for deployment)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/expenseflow.git
   cd expenseflow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the database**
   ```bash
   npm run cf-typegen
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` to see ExpenseFlow in action!

## 📖 Usage Guide

### Adding Your First Expense
1. Enter the amount in the "Amount" field
2. Select or enter a category (Food, Transportation, Entertainment, etc.)
3. Choose the expense date
4. Add an optional note for context
5. Click "Add Expense" to save

### Filtering Expenses
- Use **Quick Ranges** for common date filters
- Set **Custom Date Range** for specific periods
- Filter by **Category** to focus on particular spending types
- **Clear All** filters to see everything

### Viewing Analytics
The dashboard automatically updates to show:
- **Total Spent**: Your overall spending
- **Expense Count**: Number of transactions
- **Top Categories**: Where most money goes
- **Recent Months**: Monthly spending trends

### Editing & Deleting
- **Edit**: Click the pencil icon next to any expense
- **Delete**: Click the trash icon (with confirmation)
- **Bulk Actions**: Use filters to focus on specific groups

## 🎯 API Reference

### Expenses Endpoints

#### Get All Expenses
```http
GET /api/expenses?startDate=2024-01-01&endDate=2024-12-31&category=Food
```

#### Create Expense
```http
POST /api/expenses
Content-Type: application/json

{
  "amount": 25.99,
  "expense_date": "2024-10-03",
  "category": "Food",
  "note": "Lunch at cafe"
}
```

#### Update Expense
```http
PUT /api/expenses/{id}
Content-Type: application/json

{
  "amount": 30.99,
  "expense_date": "2024-10-03",
  "category": "Food",
  "note": "Updated lunch expense"
}
```

#### Delete Expense
```http
DELETE /api/expenses/{id}
```

### Analytics Endpoints

#### Get Summary
```http
GET /api/summary
```

#### Get Categories
```http
GET /api/categories
```

## 🏗️ Project Structure

```
src/
├── react-app/           # Frontend React application
│   ├── components/      # Reusable UI components
│   │   ├── ExpenseFilters.tsx
│   │   ├── ExpenseForm.tsx
│   │   ├── ExpenseList.tsx
│   │   └── ExpenseSummary.tsx
│   ├── hooks/          # Custom React hooks
│   │   └── useExpenses.ts
│   ├── pages/          # Page components
│   │   └── Home.tsx
│   └── main.tsx        # Application entry point
├── shared/             # Shared types and utilities
│   └── types.ts        # TypeScript type definitions
└── worker/             # Backend API (Cloudflare Worker)
    └── index.ts        # API routes and handlers
```

## 🎨 Design Philosophy

ExpenseFlow follows modern design principles:

- **Minimalist**: Clean interfaces that focus on content
- **Intuitive**: Everything works exactly as users expect
- **Accessible**: Designed for users of all abilities
- **Performant**: Fast loading and smooth interactions
- **Mobile-First**: Great experience on all devices

## 🚀 Deployment

### Cloudflare Workers Deployment

1. **Configure Wrangler**
   ```bash
   npx wrangler login
   ```

2. **Deploy to Cloudflare**
   ```bash
   npm run build
   npx wrangler deploy
   ```

3. **Set up D1 Database**
   ```bash
   npx wrangler d1 create expenseflow-db
   npx wrangler d1 migrations apply expenseflow-db
   ```

## 🤝 Contributing

We love contributions! Here's how to get started:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b amazing-feature`
3. **Make your changes**: Add your improvements
4. **Test thoroughly**: Ensure everything works
5. **Commit**: `git commit -m 'Add amazing feature'`
6. **Push**: `git push origin amazing-feature`
7. **Open a Pull Request**: Describe your changes

### Development Guidelines

- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Write descriptive commit messages
- Test on mobile and desktop
- Keep components small and focused

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Icons**: [Lucide React](https://lucide.dev/) for beautiful, consistent icons
- **Fonts**: [Google Fonts](https://fonts.google.com/) for typography
- **Images**: [Unsplash](https://unsplash.com/) for stunning stock photography
- **Inspiration**: Modern fintech apps and expense trackers

## 💝 Made with Love

ExpenseFlow was crafted with attention to detail, user experience, and modern web standards. Every component, animation, and interaction was thoughtfully designed to make expense tracking not just functional, but genuinely enjoyable.

---

**Happy tracking! 💰✨**

*If you find ExpenseFlow helpful, consider giving it a star ⭐ and sharing it with others who might benefit from better expense management.*
