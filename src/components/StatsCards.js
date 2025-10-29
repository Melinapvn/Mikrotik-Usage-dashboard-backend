// src/components/StatsCards.jsx
import { Box, Paper, Typography } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import UploadIcon from "@mui/icons-material/Upload";
import PeopleIcon from "@mui/icons-material/People";
import TodayIcon from "@mui/icons-material/CalendarToday";
import AutoGraphIcon from "@mui/icons-material/AutoGraph";

export default function StatsCards({ stats = {}, onSelect }) {
  // stats: { todayTotal, monthTotal, yearTotal, activeUsers }
  const cards = [
    {
      key: "today",
      title: "مصرف امروز",
      value: stats.todayTotalDisplay ?? "0 MB",
      icon: <TodayIcon fontSize="large" />,
      color: "#1976d2",
    },
    {
      key: "month",
      title: "مجموع این ماه",
      value: stats.monthTotalDisplay ?? "0 MB",
      icon: <AutoGraphIcon fontSize="large" />,
      color: "#2e7d32",
    },
    {
      key: "year",
      title: "مجموع سال",
      value: stats.yearTotalDisplay ?? "0 MB",
      icon: <UploadIcon fontSize="large" />,
      color: "#ed6c02",
    },
    {
      key: "active",
      title: "کاربران فعال",
      value: stats.activeUsers?.toLocaleString() ?? "0",
      icon: <PeopleIcon fontSize="large" />,
      color: "#6a1b9a",
    },
  ];

  return (
    <Box display="flex" gap={2} mb={3} flexWrap="wrap">
      {cards.map((card) => (
        <Paper
          key={card.key}
          onClick={() => onSelect && onSelect(card.key)}
          sx={{
            flex: 1,
            minWidth: 180,
            display: "flex",
            alignItems: "center",
            gap: 2,
            p: 2,
            color: "white",
            backgroundColor: card.color,
            borderRadius: 2,
            boxShadow: 3,
            cursor: "pointer",
            transition: "transform .12s",
            "&:hover": { transform: "translateY(-4px)" },
          }}
        >
          {card.icon}
          <Box>
            <Typography variant="subtitle2">{card.title}</Typography>
            <Typography variant="h6" fontWeight="bold">
              {card.value}
            </Typography>
          </Box>
        </Paper>
      ))}
    </Box>
  );
}