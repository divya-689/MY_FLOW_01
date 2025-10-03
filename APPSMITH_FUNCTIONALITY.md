# Appsmith-like Functionality Guide

This application now supports the complete Appsmith workflow for building dynamic, data-driven applications.

## Core Features Implemented

### 1. Expression Binding System (`{{}}` syntax)

The application supports Appsmith-style expression bindings using double curly braces `{{}}` to reference:

- **Component values**: `{{componentId.property}}`
- **API responses**: `{{apiId.data}}` or `{{apiId.response}}`
- **Global state**: `{{globalKey}}` or `{{appsmith.store.key}}`

### 2. Component State Exposure

All interactive components automatically expose their state:

#### Input Component
- `{{inputId.text}}` - Current text value
- `{{inputId.value}}` - Same as text
- `{{inputId.isValid}}` - Validation state

#### Button Component
- `{{buttonId.isLoading}}` - Loading state

#### Table Component
- `{{tableId.selectedRow}}` - Currently selected row
- `{{tableId.selectedRows}}` - Array of selected rows
- `{{tableId.tableData}}` - Full table data
- `{{tableId.pageNo}}` - Current page number
- `{{tableId.searchText}}` - Current search text

#### Select Component
- `{{selectId.selectedOption}}` - Selected option
- `{{selectId.value}}` - Selected value

#### Checkbox Component
- `{{checkboxId.isChecked}}` - Checked state
- `{{checkboxId.value}}` - Boolean value

### 3. Dynamic API Configuration

APIs can use expressions in:

**URL Parameters:**
```
https://reqres.in/api/users?search={{userSearchInput.text}}&page={{pageNumber}}
```

**Headers:**
```javascript
{
  "Authorization": "Bearer {{authToken}}",
  "X-User-Id": "{{currentUser.id}}"
}
```

**Request Body:**
```javascript
{
  "username": "{{usernameInput.text}}",
  "email": "{{emailInput.text}}"
}
```

### 4. Data Binding to Components

Components can bind to API responses dynamically:

**Table Data Binding:**
```javascript
// In Table component properties > Data tab
tableData: "{{getUsersAPI.data}}"
// or for nested data
tableData: "{{getUsersAPI.data.users}}"
```

### 5. Event-Driven Actions

All components support multiple action types on events:

#### Button Events
- `onClick` - Triggers when button is clicked

#### Input Events
- `onTextChanged` - Triggers on every keystroke
- `onFocusLost` - Triggers when input loses focus
- `onSubmit` - Triggers on Enter key press

#### Table Events
- `onRowSelected` - Triggers when row is selected
- `onPageChange` - Triggers on pagination change
- `onSearchTextChanged` - Triggers on search

### 6. Action Types

Each event can trigger various actions:

1. **Execute a Query** - Run an API call
2. **Execute JS Function** - Run custom JavaScript
3. **Navigate to** - Navigate to URL or page
4. **Show Alert** - Display alert message
5. **Show Modal** - Open a modal
6. **Store Value** - Save to global state
7. **Copy to Clipboard** - Copy text
8. **Download** - Download file

## Complete Workflow Example

Here's the exact Appsmith workflow you described:

### Step 1: Create an Input Widget

1. Drag an **Input** component to canvas
2. Set its ID to `userSearchInput` (in properties)
3. Set placeholder: "Search users..."

### Step 2: Create an API

1. Go to **APIs Panel** (left sidebar)
2. Click **+ New API**
3. Name it: `getUsersAPI`
4. Method: `GET`
5. URL: `https://reqres.in/api/users?search={{userSearchInput.text}}`
6. The `{{userSearchInput.text}}` will be replaced with actual input value

### Step 3: Create a Button

1. Drag a **Button** component to canvas
2. Set label: "Search User"
3. Go to **Actions Tab** in properties
4. Configure `onClick`:
   - Select action type: **Execute a query**
   - Select API: `getUsersAPI`

### Step 4: Create a Table

1. Drag a **Table** component to canvas
2. Go to **Data Tab** in properties
3. Set **Table Data**: `{{getUsersAPI.data.data}}`
   - Note: `data.data` because reqres.in returns `{ data: [...] }`
4. Enable **Show Pagination**
5. Enable **Client Side Search**

### Step 5: Test the Flow

1. Enter "Michael" in the input field
2. Click "Search User" button
3. API executes with the search parameter
4. Table automatically updates with filtered results

## How It Works Behind the Scenes

### Expression Evaluation Flow

1. **User enters text** in Input
   - Input component updates its internal state
   - Component state is saved to global store: `userSearchInput.props.defaultText = "Michael"`

2. **User clicks Button**
   - Button executes the `onClick` action
   - Action type is "Execute a query" with target `getUsersAPI`

3. **API Execution**
   - System evaluates all expressions in API configuration
   - `{{userSearchInput.text}}` → looks up component with ID `userSearchInput`
   - Retrieves `userSearchInput.props.defaultText` → "Michael"
   - Final URL becomes: `https://reqres.in/api/users?search=Michael`

4. **API Response**
   - Response is stored in `getUsersAPI.response`
   - Data structure: `{ data: [{ id: 1, first_name: "Michael", ... }] }`

5. **Table Updates**
   - Table's `tableData` property has binding: `{{getUsersAPI.data.data}}`
   - System evaluates this expression
   - Gets `getUsersAPI.response.data` → array of users
   - Table automatically re-renders with new data

## Advanced Features

### Nested Data Access

```javascript
// Access nested API data
{{getUsersAPI.data.users[0].name}}

// Access deeply nested properties
{{complexAPI.response.data.results.items}}
```

### Computed Values

```javascript
// Filter data
{{getUsersAPI.data.filter(user => user.role === 'Admin')}}

// Map data
{{productList.data.map(p => p.name)}}

// Calculate totals
{{orderItems.data.reduce((sum, item) => sum + item.price, 0)}}
```

### Conditional Bindings

```javascript
// Conditional expressions
{{userInput.text.length > 0 ? "Valid" : "Invalid"}}

// Complex conditions
{{userRole === 'admin' ? adminAPI.data : userAPI.data}}
```

### Multiple Component References

```javascript
// Combine multiple inputs
https://api.example.com/search?name={{nameInput.text}}&age={{ageInput.text}}

// Use multiple API responses
{{api1.data.concat(api2.data)}}
```

## Component Property Reference

### Common Properties (All Components)

- `visible` - Show/hide component
- `disabled` - Enable/disable interaction
- `animateLoading` - Show loading animation

### Input-Specific Properties

- `label` - Input label text
- `placeholder` - Placeholder text
- `defaultText` - Initial value
- `inputType` - TEXT, NUMBER, PASSWORD, EMAIL, SEARCH, PHONE, CURRENCY
- `required` - Mark as required field
- `maxChars` - Maximum character limit
- `regex` - Validation regex pattern
- `errorMessage` - Custom error message

### Button-Specific Properties

- `label` - Button text
- `variant` - PRIMARY, SECONDARY, TERTIARY
- `size` - SMALL, MEDIUM, LARGE
- `tooltip` - Hover tooltip text

### Table-Specific Properties

- `tableData` - Data source (supports bindings)
- `defaultPageSize` - Rows per page
- `showPagination` - Enable pagination
- `enableClientSideSearch` - Enable search
- `multiRowSelection` - Allow multiple row selection

## Best Practices

1. **Name Components Meaningfully**
   - Use descriptive IDs: `userSearchInput`, `productTable`, `submitButton`
   - Makes bindings self-documenting: `{{userSearchInput.text}}`

2. **Structure API Responses**
   - Keep response structure consistent
   - Document nested data paths
   - Use `getUsersAPI.data.data` for nested arrays

3. **Handle Loading States**
   - Set `animateLoading: true` on buttons
   - Show loading state: `{{myAPI.isLoading}}`
   - Disable actions during loading

4. **Error Handling**
   - Check for errors: `{{myAPI.error}}`
   - Show user-friendly messages
   - Use onFailure callbacks

5. **Validation**
   - Validate inputs before API calls
   - Use `required`, `regex`, `maxChars` properties
   - Check `{{input.isValid}}` before submission

## Troubleshooting

### Expression Not Evaluating

- Check component ID matches exactly (case-sensitive)
- Verify component exists on canvas
- Ensure API has been run at least once
- Check browser console for errors

### API Not Sending Correct Data

- Verify expression syntax: `{{componentId.property}}`
- Check component has updated state
- Test API with hardcoded values first
- Inspect network tab for actual request

### Table Not Showing Data

- Verify API response structure
- Check binding path matches response
- Use `{{apiId.data}}` or `{{apiId.response}}`
- For nested data: `{{apiId.data.data}}`

## Comparison with Appsmith

This implementation provides the same core workflow as Appsmith:

✅ **Drag-and-drop UI builder**
✅ **Component library** (Button, Input, Table, etc.)
✅ **API builder** with authentication
✅ **Expression bindings** (`{{}}` syntax)
✅ **Event-driven actions**
✅ **Data binding** to components
✅ **Dynamic API parameters**
✅ **Global state management**
✅ **Properties panel** for configuration

The key difference is this runs entirely in the browser as a local development tool, while Appsmith is a hosted platform with backend services.
