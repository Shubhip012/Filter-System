import React, { useState } from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';
import { Plus, FilterX } from 'lucide-react';
import { FilterCondition, FieldDefinition } from '../types';
import { FilterRow } from './FilterRow';

interface FilterBuilderProps {
  fields: FieldDefinition[];
  filters: FilterCondition[];
  onFiltersChange: (filters: FilterCondition[]) => void;
}

export const FilterBuilder: React.FC<FilterBuilderProps> = ({
  fields,
  filters,
  onFiltersChange
}) => {
  const addFilter = () => {
    const newFilter: FilterCondition = {
      id: `filter-${Date.now()}`,
      field: '',
      operator: 'equals',
      value: undefined
    };
    onFiltersChange([...filters, newFilter]);
  };

  const updateFilter = (id: string, updatedCondition: FilterCondition) => {
    onFiltersChange(
      filters.map(f => f.id === id ? updatedCondition : f)
    );
  };

  const removeFilter = (id: string) => {
    onFiltersChange(filters.filter(f => f.id !== id));
  };

  const clearAllFilters = () => {
    onFiltersChange([]);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        mb: 3,
        bgcolor: 'background.default',
        border: '2px solid',
        borderColor: 'divider',
        borderRadius: 3
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: '-0.02em' }}>
          Filters
        </Typography>
        {filters.length > 0 && (
          <Button
            startIcon={<FilterX size={18} />}
            onClick={clearAllFilters}
            variant="outlined"
            size="small"
            color="error"
            sx={{
              textTransform: 'none',
              borderRadius: 2
            }}
          >
            Clear All
          </Button>
        )}
      </Box>

      <Box sx={{ mb: 2 }}>
        {filters.map((filter) => (
          <FilterRow
            key={filter.id}
            condition={filter}
            fields={fields}
            onUpdate={(updated) => updateFilter(filter.id, updated)}
            onRemove={() => removeFilter(filter.id)}
          />
        ))}
      </Box>

      <Button
        startIcon={<Plus size={18} />}
        onClick={addFilter}
        variant="contained"
        sx={{
          textTransform: 'none',
          borderRadius: 2,
          px: 3,
          fontWeight: 600
        }}
      >
        Add Filter
      </Button>

      {filters.length === 0 && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 2, fontStyle: 'italic' }}
        >
          No filters applied. Click "Add Filter" to start filtering data.
        </Typography>
      )}
    </Paper>
  );
};
