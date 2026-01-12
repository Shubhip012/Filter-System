import { FieldDefinition, OperatorDefinition } from '../types';

export const fieldDefinitions: FieldDefinition[] = [
  {
    key: 'name',
    label: 'Name',
    type: 'text',
    operators: ['equals', 'contains', 'startsWith', 'endsWith', 'notContains']
  },
  {
    key: 'email',
    label: 'Email',
    type: 'text',
    operators: ['equals', 'contains', 'startsWith', 'endsWith', 'notContains']
  },
  {
    key: 'department',
    label: 'Department',
    type: 'select',
    operators: ['is', 'isNot'],
    options: [
      'Engineering',
      'Design',
      'Marketing',
      'Sales',
      'HR',
      'Finance',
      'Product',
      'Customer Success'
    ]
  },
  {
    key: 'role',
    label: 'Role',
    type: 'text',
    operators: ['equals', 'contains', 'startsWith', 'endsWith', 'notContains']
  },
  {
    key: 'salary',
    label: 'Salary',
    type: 'amount',
    operators: ['between', 'greaterThan', 'lessThan', 'greaterThanOrEqual', 'lessThanOrEqual']
  },
  {
    key: 'joinDate',
    label: 'Join Date',
    type: 'date',
    operators: ['between']
  },
  {
    key: 'isActive',
    label: 'Active Status',
    type: 'boolean',
    operators: ['is']
  },
  {
    key: 'skills',
    label: 'Skills',
    type: 'multiselect',
    operators: ['in', 'notIn'],
    options: [
      'React',
      'TypeScript',
      'Python',
      'Node.js',
      'AWS',
      'Docker',
      'Figma',
      'SQL',
      'JavaScript',
      'Java',
      'Kubernetes',
      'GraphQL'
    ]
  },
  {
    key: 'address.city',
    label: 'City',
    type: 'text',
    operators: ['equals', 'contains', 'startsWith', 'endsWith', 'notContains']
  },
  {
    key: 'address.state',
    label: 'State',
    type: 'select',
    operators: ['is', 'isNot'],
    options: [
      'CA',
      'NY',
      'TX',
      'WA',
      'FL',
      'IL',
      'MA',
      'OR',
      'CO',
      'GA',
      'AZ',
      'PA',
      'DC'
    ]
  },
  {
    key: 'projects',
    label: 'Project Count',
    type: 'number',
    operators: ['equals', 'greaterThan', 'lessThan', 'greaterThanOrEqual', 'lessThanOrEqual']
  },
  {
    key: 'performanceRating',
    label: 'Performance Rating',
    type: 'number',
    operators: ['equals', 'greaterThan', 'lessThan', 'greaterThanOrEqual', 'lessThanOrEqual']
  }
];

export const operatorsByType: Record<string, OperatorDefinition[]> = {
  text: [
    { value: 'equals', label: 'Equals' },
    { value: 'contains', label: 'Contains' },
    { value: 'startsWith', label: 'Starts With' },
    { value: 'endsWith', label: 'Ends With' },
    { value: 'notContains', label: 'Does Not Contain' }
  ],
  number: [
    { value: 'equals', label: 'Equals' },
    { value: 'greaterThan', label: 'Greater Than' },
    { value: 'lessThan', label: 'Less Than' },
    { value: 'greaterThanOrEqual', label: 'Greater Than or Equal' },
    { value: 'lessThanOrEqual', label: 'Less Than or Equal' }
  ],
  date: [
    { value: 'between', label: 'Between', requiresTwoValues: true }
  ],
  amount: [
    { value: 'between', label: 'Between', requiresTwoValues: true }
  ],
  select: [
    { value: 'is', label: 'Is' },
    { value: 'isNot', label: 'Is Not' }
  ],
  multiselect: [
    { value: 'in', label: 'In' },
    { value: 'notIn', label: 'Not In' }
  ],
  boolean: [
    { value: 'is', label: 'Is' }
  ]
};
