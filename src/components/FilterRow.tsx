import React from "react";
import {
  Box,
  FormControl,
  Select,
  MenuItem,
  IconButton,
  Paper,
} from "@mui/material";
import { Trash2 } from "lucide-react";
import { FilterCondition, FieldDefinition, Operator } from "../types";
import { FilterInput } from "./FilterInput";
import { getOperatorLabel } from "../utils/filterUtils";

interface FilterRowProps {
  condition: FilterCondition;
  fields: FieldDefinition[];
  onUpdate: (condition: FilterCondition) => void;
  onRemove: () => void;
}

export const FilterRow: React.FC<FilterRowProps> = ({
  condition,
  fields,
  onUpdate,
  onRemove,
}) => {
  const selectedField = fields.find((f) => f.key === condition.field);

  const handleFieldChange = (fieldKey: string) => {
    const field = fields.find((f) => f.key === fieldKey);
    if (field) {
      onUpdate({
        ...condition,
        field: fieldKey,
        operator: field.operators[0],
        value: undefined,
      });
    }
  };

  const handleOperatorChange = (operator: Operator) => {
    onUpdate({
      ...condition,
      operator,
      value: undefined,
    });
  };

  const handleValueChange = (value: any) => {
    onUpdate({
      ...condition,
      value,
    });
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        mb: 2,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        bgcolor: "background.paper",
        transition: "all 0.2s",
        "&:hover": {
          borderColor: "primary.main",
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        },
      }}
    >
      <Box
        sx={{ display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap" }}
      >
        {/* Field Select */}
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <Select
            value={condition.field}
            onChange={(e) => handleFieldChange(e.target.value)}
            displayEmpty
          >
            <MenuItem value="" disabled>
              Select field
            </MenuItem>
            {fields.map((field) => (
              <MenuItem key={field.key} value={field.key}>
                {field.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Operator Select */}
        {selectedField && (
          <FormControl size="small" sx={{ minWidth: 180 }}>
            <Select
              value={condition.operator}
              onChange={(e) => handleOperatorChange(e.target.value as Operator)}
            >
              {selectedField.operators.map((op) => (
                <MenuItem key={op} value={op}>
                  {getOperatorLabel(op)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        {/* Value Input */}
        {selectedField && condition.operator && (
          <FilterInput
            field={selectedField}
            operator={condition.operator}
            value={condition.value}
            onChange={handleValueChange}
          />
        )}

        {/* Remove Button */}
        <IconButton
          onClick={onRemove}
          size="small"
          sx={{
            ml: "auto",
            color: "error.main",
            "&:hover": {
              bgcolor: "error.lighter",
            },
          }}
        >
          <Trash2 size={18} />
        </IconButton>
      </Box>
    </Paper>
  );
};
