import { FieldDefinition, OperatorDefinition } from '../types';

export const fieldDefinitions: FieldDefinition[] = [
  {
    id: 'name',
    label: 'Name',
    type: 'text',
    path: 'name'
  },
  {
    id: 'email',
    label: 'Email',
    type: 'text',
    path: 'email'
  },
  {
    id: 'department',
    label: 'Department',
    type: 'select',
    path: 'department',
    options: [
      { label: 'Engineering', value: 'Engineering' },
      { label: 'Design', value: 'Design' },
      { label: 'Marketing', value: 'Marketing' },
      { label: 'Sales', value: 'Sales' },
      { label: 'HR', value: 'HR' },
      { label: 'Finance', value: 'Finance' },
      { label: 'Product', value: 'Product' },
      { label: 'Customer Success', value: 'Customer Success' }
    ]
  },
  {
    id: 'role',
    label: 'Role',
    type: 'text',
    path: 'role'
  },
  {
    id: 'salary',
    label: 'Salary',
    type: 'amount',
    path: 'salary'
  },
  {
    id: 'joinDate',
    label: 'Join Date',
    type: 'date',
    path: 'joinDate'
  },
  {
    id: 'isActive',
    label: 'Active Status',
    type: 'boolean',
    path: 'isActive'
  },
  {
    id: 'skills',
    label: 'Skills',
    type: 'multiselect',
    path: 'skills',
    options: [
      { label: 'React', value: 'React' },
      { label: 'TypeScript', value: 'TypeScript' },
      { label: 'Python', value: 'Python' },
      { label: 'Node.js', value: 'Node.js' },
      { label: 'AWS', value: 'AWS' },
      { label: 'Docker', value: 'Docker' },
      { label: 'Figma', value: 'Figma' },
      { label: 'SQL', value: 'SQL' },
      { label: 'JavaScript', value: 'JavaScript' },
      { label: 'Java', value: 'Java' },
      { label: 'Kubernetes', value: 'Kubernetes' },
      { label: 'GraphQL', value: 'GraphQL' }
    ]
  },
  {
    id: 'city',
    label: 'City',
    type: 'text',
    path: 'address.city'
  },
  {
    id: 'state',
    label: 'State',
    type: 'select',
    path: 'address.state',
    options: [
      { label: 'California (CA)', value: 'CA' },
      { label: 'New York (NY)', value: 'NY' },
      { label: 'Texas (TX)', value: 'TX' },
      { label: 'Washington (WA)', value: 'WA' },
      { label: 'Florida (FL)', value: 'FL' },
      { label: 'Illinois (IL)', value: 'IL' },
      { label: 'Massachusetts (MA)', value: 'MA' },
      { label: 'Oregon (OR)', value: 'OR' },
      { label: 'Colorado (CO)', value: 'CO' },
      { label: 'Georgia (GA)', value: 'GA' },
      { label: 'Arizona (AZ)', value: 'AZ' },
      { label: 'Pennsylvania (PA)', value: 'PA' },
      { label: 'DC', value: 'DC' }
    ]
  },
  {
    id: 'projects',
    label: 'Project Count',
    type: 'number',
    path: 'projects'
  },
  {
    id: 'performanceRating',
    label: 'Performance Rating',
    type: 'number',
    path: 'performanceRating'
  }
];

export const operatorsByType: Record<string, OperatorDefinition[]> = {
  text: [
    { value: 'equals', label: 'Equals' },
    { value: 'contains', label: 'Contains' },
    { value: 'startsWith', label: 'Starts With' },
    { value: 'endsWith', label: 'Ends With' },
    { value: 'doesNotContain', label: 'Does Not Contain' }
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
