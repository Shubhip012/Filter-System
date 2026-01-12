import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Chip,
  TableSortLabel
} from '@mui/material';
import { Employee } from '../types';

interface DataTableProps {
  data: Employee[];
  totalCount: number;
}

type SortField = keyof Employee | 'address.city';
type SortOrder = 'asc' | 'desc';

export const DataTable: React.FC<DataTableProps> = ({ data, totalCount }) => {
  const [sortField, setSortField] = useState<SortField>('id');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const handleSort = (field: SortField) => {
    const isAsc = sortField === field && sortOrder === 'asc';
    setSortOrder(isAsc ? 'desc' : 'asc');
    setSortField(field);
  };

  const getNestedValue = (obj: any, path: string): any => {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  };

  const sortedData = [...data].sort((a, b) => {
    const aVal = getNestedValue(a, sortField);
    const bVal = getNestedValue(b, sortField);
    
    if (aVal === bVal) return 0;
    if (aVal === null || aVal === undefined) return 1;
    if (bVal === null || bVal === undefined) return -1;
    
    const comparison = aVal > bVal ? 1 : -1;
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  if (data.length === 0) {
    return (
      <Paper
        elevation={0}
        sx={{
          p: 8,
          textAlign: 'center',
          bgcolor: 'background.default',
          border: '2px dashed',
          borderColor: 'divider',
          borderRadius: 3
        }}
      >
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No Results Found
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Try adjusting your filters to see more results
        </Typography>
      </Paper>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
        <Chip
          label={`${data.length} of ${totalCount} records`}
          color="primary"
          variant="outlined"
          sx={{ fontWeight: 600 }}
        />
      </Box>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 3,
          overflow: 'hidden'
        }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: 'background.default' }}>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'id'}
                  direction={sortField === 'id' ? sortOrder : 'asc'}
                  onClick={() => handleSort('id')}
                  sx={{ fontWeight: 700 }}
                >
                  ID
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'name'}
                  direction={sortField === 'name' ? sortOrder : 'asc'}
                  onClick={() => handleSort('name')}
                  sx={{ fontWeight: 700 }}
                >
                  Name
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'department'}
                  direction={sortField === 'department' ? sortOrder : 'asc'}
                  onClick={() => handleSort('department')}
                  sx={{ fontWeight: 700 }}
                >
                  Department
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Role</TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'salary'}
                  direction={sortField === 'salary' ? sortOrder : 'asc'}
                  onClick={() => handleSort('salary')}
                  sx={{ fontWeight: 700 }}
                >
                  Salary
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'joinDate'}
                  direction={sortField === 'joinDate' ? sortOrder : 'asc'}
                  onClick={() => handleSort('joinDate')}
                  sx={{ fontWeight: 700 }}
                >
                  Join Date
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>City</TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'projects'}
                  direction={sortField === 'projects' ? sortOrder : 'asc'}
                  onClick={() => handleSort('projects')}
                  sx={{ fontWeight: 700 }}
                >
                  Projects
                </TableSortLabel>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedData.map((employee) => (
              <TableRow
                key={employee.id}
                sx={{
                  '&:hover': { bgcolor: 'action.hover' },
                  transition: 'background-color 0.2s'
                }}
              >
                <TableCell>{employee.id}</TableCell>
                <TableCell sx={{ fontWeight: 500 }}>{employee.name}</TableCell>
                <TableCell sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                  {employee.email}
                </TableCell>
                <TableCell>
                  <Chip
                    label={employee.department}
                    size="small"
                    sx={{ fontWeight: 500 }}
                  />
                </TableCell>
                <TableCell sx={{ color: 'text.secondary' }}>{employee.role}</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>
                  ${employee.salary.toLocaleString()}
                </TableCell>
                <TableCell>{new Date(employee.joinDate).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Chip
                    label={employee.isActive ? 'Active' : 'Inactive'}
                    size="small"
                    color={employee.isActive ? 'success' : 'default'}
                    sx={{ fontWeight: 500 }}
                  />
                </TableCell>
                <TableCell>{employee.address.city}</TableCell>
                <TableCell>{employee.projects}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
