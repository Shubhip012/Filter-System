# Dynamic Filter System

A production-grade, type-safe dynamic filter component system built with React 18, TypeScript, and Material UI. This system demonstrates advanced component architecture, state management, and real-time client-side data filtering.

## 🎯 Features

### Core Functionality
- **Dynamic Filter Builder**: Add, modify, and remove multiple filter conditions
- **Multi-Type Support**: Text, Number, Date, Amount, Select, Multi-select, and Boolean fields
- **Real-time Filtering**: Instant table updates as filters are applied
- **Type-Safe**: Full TypeScript implementation with strict typing
- **Sortable Table**: Click column headers to sort data
- **Professional UI**: Clean, modern design with Material UI components

### Filter Types Supported

1. **Text Fields** (Name, Email, Role, City)
   - Operators: Equals, Contains, Starts With, Ends With, Does Not Contain
   
2. **Number Fields** (Projects, Performance Rating)
   - Operators: Equals, Greater Than, Less Than, Greater/Less Than or Equal
   
3. **Amount/Currency Fields** (Salary)
   - Operators: Between (range), Greater Than, Less Than, etc.
   
4. **Date Fields** (Join Date)
   - Operators: Between (date range picker)
   
5. **Single Select** (Department)
   - Operators: Is, Is Not
   
6. **Multi-Select** (Skills)
   - Operators: In, Not In
   
7. **Boolean** (Active Status)
   - Operators: Is (true/false toggle)

## 🏗️ Architecture

### Component Structure
```
src/
├── components/
│   ├── FilterBuilder.tsx    # Main filter container
│   ├── FilterRow.tsx         # Individual filter condition
│   ├── FilterInput.tsx       # Dynamic input renderer
│   └── DataTable.tsx         # Sortable data table
├── types/
│   └── index.ts              # TypeScript type definitions
├── data/
│   └── mockData.ts           # 50 employee records + field definitions
├── utils/
│   └── filterUtils.ts        # Filtering logic
└── App.tsx                   # Main application
```

### Key Design Principles
- **Separation of Concerns**: UI, logic, and data are cleanly separated
- **Type Safety**: Comprehensive TypeScript interfaces throughout
- **Reusability**: Components are designed to work independently
- **Extensibility**: Easy to add new field types and operators
- **Performance**: Efficient filtering with useMemo optimization

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Extract the project**
   ```bash
   unzip dynamic-filter-system.zip
   cd filter-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` folder.

## 📊 Sample Data

The system includes 50 diverse employee records with:
- Personal information (name, email)
- Employment details (department, role, salary, join date)
- Status information (active/inactive)
- Skills array (multiple technologies)
- Nested address object (city, state, country)
- Performance metrics (projects, rating, last review)

## 🎨 Design Features

- **Custom Theme**: Professional color palette with gradient header
- **Typography**: Distinctive font pairing (Syne + JetBrains Mono)
- **Smooth Transitions**: Hover effects and animations
- **Responsive Layout**: Works on all screen sizes
- **Clean UI**: Modern, minimalist design with great UX

## 🔧 Technical Implementation

### Filter Logic
- **AND Logic**: Multiple filters are combined with AND (all must match)
- **Case-Insensitive**: Text matching ignores case
- **Date Ranges**: Proper date parsing and comparison
- **Array Filtering**: Supports IN/NOT IN for multi-select fields
- **Nested Objects**: Can filter on nested properties (e.g., address.city)

### State Management
- React hooks (useState, useMemo)
- Efficient re-rendering with memoization
- Controlled components throughout

### Type System
```typescript
// Core filter types
FilterCondition: { id, field, operator, value }
FieldDefinition: { key, label, type, operators, options? }
Operator: Union type of all supported operators
```

## 📝 Usage Examples

### Adding a Filter
1. Click "Add Filter"
2. Select a field (e.g., "Department")
3. Choose an operator (e.g., "Is")
4. Select/enter a value (e.g., "Engineering")
5. Data updates automatically

### Complex Filtering
Combine multiple filters:
- Department = Engineering
- Salary between $100,000 - $150,000
- Join Date between 2020-2022
- Skills includes "React"

### Clearing Filters
- Remove individual filters with the trash icon
- Click "Clear All" to reset all filters

## 🎯 Key Features Demonstrated

✅ Type-safe component architecture  
✅ Dynamic input rendering based on field type  
✅ Client-side filtering algorithms  
✅ Real-time table updates  
✅ Sortable columns  
✅ Date range pickers  
✅ Multi-select with checkboxes  
✅ Nested object filtering  
✅ Performance optimization  
✅ Professional UI/UX  

## 📦 Dependencies

- React 18.2.0
- TypeScript 5.3.3
- Material UI 5.14.20
- MUI X Date Pickers 6.18.5
- Lucide React 0.263.1
- date-fns 2.30.0
- Vite 5.0.8

## 🎓 Learning Points

This project demonstrates:
- Advanced React patterns and hooks
- TypeScript best practices
- Component composition
- State management strategies
- Filtering algorithms
- Material UI customization
- Responsive design
- Code organization

## 📄 License

MIT License - Free to use for learning and projects

## 👤 Author

Built as a technical assessment demonstrating frontend development skills.

---

**Note**: This is a client-side only application. All filtering happens in the browser with no backend required.
