import { Employee, FilterCondition, Operator } from "../types";

// Helper to get nested property value
const getNestedValue = (obj: any, path: string): any => {
  return path.split(".").reduce((current, key) => current?.[key], obj);
};

// Apply a single filter condition
const applyCondition = (
  item: Employee,
  condition: FilterCondition
): boolean => {
  const value = getNestedValue(item, condition.field);
  const filterValue = condition.value;

  switch (condition.operator) {
    case "equals":
      return String(value).toLowerCase() === String(filterValue).toLowerCase();

    case "contains":
      return String(value)
        .toLowerCase()
        .includes(String(filterValue).toLowerCase());

    case "startsWith":
      return String(value)
        .toLowerCase()
        .startsWith(String(filterValue).toLowerCase());

    case "endsWith":
      return String(value)
        .toLowerCase()
        .endsWith(String(filterValue).toLowerCase());

    case "notContains":
      return !String(value)
        .toLowerCase()
        .includes(String(filterValue).toLowerCase());

    case "greaterThan":
      return Number(value) > Number(filterValue);

    case "lessThan":
      return Number(value) < Number(filterValue);

    case "greaterThanOrEqual":
      return Number(value) >= Number(filterValue);

    case "lessThanOrEqual":
      return Number(value) <= Number(filterValue);

    case "between":
      if (filterValue.min !== undefined && filterValue.max !== undefined) {
        // For dates
        if (filterValue.startDate && filterValue.endDate) {
          const itemDate = new Date(value);
          const startDate = new Date(filterValue.startDate);
          const endDate = new Date(filterValue.endDate);
          return itemDate >= startDate && itemDate <= endDate;
        }
        // For numbers/amounts
        return (
          Number(value) >= Number(filterValue.min) &&
          Number(value) <= Number(filterValue.max)
        );
      }
      return true;

    case "is":
      if (typeof value === "boolean") {
        return value === filterValue;
      }
      return String(value).toLowerCase() === String(filterValue).toLowerCase();

    case "isNot":
      return String(value).toLowerCase() !== String(filterValue).toLowerCase();

    case "in":
      if (Array.isArray(value)) {
        return filterValue.some((fv: string) => value.includes(fv));
      }
      return filterValue.includes(value);

    case "notIn":
      if (Array.isArray(value)) {
        return !filterValue.some((fv: string) => value.includes(fv));
      }
      return !filterValue.includes(value);

    default:
      return true;
  }
};

// Apply all filters (AND logic between different fields)
export const applyFilters = (
  data: Employee[],
  filters: FilterCondition[]
): Employee[] => {
  if (filters.length === 0) return data;

  return data.filter((item) => {
    return filters.every((condition) => applyCondition(item, condition));
  });
};

// Get operator label for display
export const getOperatorLabel = (operator: Operator): string => {
  const labels: Record<Operator, string> = {
    equals: "Equals",
    contains: "Contains",
    startsWith: "Starts With",
    endsWith: "Ends With",
    notContains: "Does Not Contain",
    greaterThan: "Greater Than",
    lessThan: "Less Than",
    greaterThanOrEqual: "Greater Than or Equal",
    lessThanOrEqual: "Less Than or Equal",
    between: "Between",
    is: "Is",
    isNot: "Is Not",
    in: "In",
    notIn: "Not In",
  };
  return labels[operator] || operator;
};
