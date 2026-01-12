// Type definitions for the filter system
export type FieldType = 'text' | 'number' | 'date' | 'amount' | 'select' | 'multiselect' | 'boolean';

export type Operator = 
  | 'equals' 
  | 'contains' 
  | 'startsWith' 
  | 'endsWith' 
  | 'notContains'
  | 'greaterThan'
  | 'lessThan'
  | 'greaterThanOrEqual'
  | 'lessThanOrEqual'
  | 'between'
  | 'is'
  | 'isNot'
  | 'in'
  | 'notIn';

export interface FilterCondition {
  id: string;
  field: string;
  operator: Operator;
  value: any;
}

export interface FieldDefinition {
  key: string;
  label: string;
  type: FieldType;
  operators: Operator[];
  options?: string[]; // For select/multiselect fields
}

export interface OperatorDefinition {
  value: Operator;
  label: string;
  requiresTwoValues?: boolean;
}

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  salary: number;
  joinDate: string;
  isActive: boolean;
  skills: string[];
  address: {
    city: string;
    state: string;
    country: string;
  };
  projects: number;
  lastReview: string;
  performanceRating: number;
}
