import React, { useState, useMemo } from "react";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Container,
  Box,
  Typography,
} from "@mui/material";
import { FilterBuilder } from "./components/FilterBuilder";
import { DataTable } from "./components/DataTable";
import { FilterCondition } from "./types";
import { employees, fieldDefinitions } from "./data/mockData";
import { applyFilters } from "./utils/filterUtils";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0f172a",
      light: "#334155",
      dark: "#020617",
    },
    secondary: {
      main: "#7c3aed",
      light: "#a78bfa",
      dark: "#5b21b6",
    },
    background: {
      default: "#f8fafc",
      paper: "#ffffff",
    },
    error: {
      main: "#ef4444",
    },
  },
  typography: {
    fontFamily: '"JetBrains Mono", "Roboto Mono", monospace',
    h4: {
      fontFamily: '"Syne", sans-serif',
      fontWeight: 800,
      letterSpacing: "-0.03em",
    },
    h6: {
      fontFamily: '"Syne", sans-serif',
      fontWeight: 700,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 8,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});

function App() {
  const [filters, setFilters] = useState<FilterCondition[]>([]);

  const filteredData = useMemo(() => {
    return applyFilters(employees, filters);
  }, [filters]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "background.default",
          py: 6,
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ mb: 6, textAlign: "center" }}>
            <Typography
              variant="h4"
              gutterBottom
              sx={{
                background: "linear-gradient(135deg, #0f172a 0%, #7c3aed 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                mb: 1,
              }}
            >
              Dynamic Filter System
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ fontWeight: 500 }}
            >
              Type-safe, real-time filtering for complex data structures
            </Typography>
          </Box>

          <FilterBuilder
            fields={fieldDefinitions}
            filters={filters}
            onFiltersChange={setFilters}
          />

          <DataTable data={filteredData} totalCount={employees.length} />
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
