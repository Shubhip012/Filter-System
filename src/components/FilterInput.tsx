import React from 'react';
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  Checkbox,
  FormControlLabel,
  Chip,
  OutlinedInput,
  Box,
  Switch
} from '@mui/material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { FieldDefinition, Operator } from '../types';

interface FilterInputProps {
  field: FieldDefinition;
  operator: Operator;
  value: any;
  onChange: (value: any) => void;
}

export const FilterInput: React.FC<FilterInputProps> = ({ field, operator, value, onChange }) => {
  // Text input
  if (field.type === 'text') {
    return (
      <TextField
        size="small"
        placeholder={`Enter ${field.label.toLowerCase()}`}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        sx={{ minWidth: 200 }}
      />
    );
  }

  // Number input
  if (field.type === 'number') {
    return (
      <TextField
        size="small"
        type="number"
        placeholder={`Enter ${field.label.toLowerCase()}`}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        sx={{ minWidth: 150 }}
      />
    );
  }

  // Amount input (between)
  if (field.type === 'amount') {
    if (operator === 'between') {
      return (
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <TextField
            size="small"
            type="number"
            placeholder="Min"
            value={value?.min || ''}
            onChange={(e) => onChange({ ...value, min: e.target.value })}
            sx={{ width: 120 }}
          />
          <span style={{ color: '#888' }}>to</span>
          <TextField
            size="small"
            type="number"
            placeholder="Max"
            value={value?.max || ''}
            onChange={(e) => onChange({ ...value, max: e.target.value })}
            sx={{ width: 120 }}
          />
        </Box>
      );
    }
    return (
      <TextField
        size="small"
        type="number"
        placeholder={`Enter amount`}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        sx={{ minWidth: 150 }}
      />
    );
  }

  // Date input (between range)
  if (field.type === 'date' && operator === 'between') {
    return (
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <DatePicker
            label="Start Date"
            value={value?.startDate || null}
            onChange={(newValue) => onChange({ ...value, startDate: newValue })}
            slotProps={{ textField: { size: 'small', sx: { width: 160 } } }}
          />
          <span style={{ color: '#888' }}>to</span>
          <DatePicker
            label="End Date"
            value={value?.endDate || null}
            onChange={(newValue) => onChange({ ...value, endDate: newValue })}
            slotProps={{ textField: { size: 'small', sx: { width: 160 } } }}
          />
        </Box>
      </LocalizationProvider>
    );
  }

  // Select (single)
  if (field.type === 'select') {
    return (
      <FormControl size="small" sx={{ minWidth: 180 }}>
        <Select
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          displayEmpty
        >
          <MenuItem value="" disabled>Select {field.label.toLowerCase()}</MenuItem>
          {field.options?.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  }

  // Multi-select
  if (field.type === 'multiselect') {
    return (
      <FormControl size="small" sx={{ minWidth: 220 }}>
        <Select
          multiple
          value={value || []}
          onChange={(e) => onChange(e.target.value)}
          input={<OutlinedInput />}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {(selected as string[]).map((val) => (
                <Chip key={val} label={val} size="small" />
              ))}
            </Box>
          )}
        >
          {field.options?.map((option) => (
            <MenuItem key={option} value={option}>
              <Checkbox checked={(value || []).indexOf(option) > -1} />
              {option}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  }

  // Boolean
  if (field.type === 'boolean') {
    return (
      <FormControlLabel
        control={
          <Switch
            checked={value || false}
            onChange={(e) => onChange(e.target.checked)}
          />
        }
        label={value ? 'Active' : 'Inactive'}
      />
    );
  }

  return null;
};
