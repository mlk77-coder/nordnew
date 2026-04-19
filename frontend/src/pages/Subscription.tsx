import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { API_BASE_URL } from "../API_URL";
import { useAlert } from "../context/AlertContext";
import { useToken } from "../context/TokenContext";
import dayjs from "dayjs";
import { InfoRounded } from "@mui/icons-material";

const NotSetYet = () => {
  return (
    <Stack direction="row" justifyContent="center" alignItems="center" gap={1}>
      <Typography fontSize={12} color="gray">
        No Set Yet
      </Typography>
      <Tooltip title="Contact the admin to set the price of each item">
        <InfoRounded sx={{ fontSize: 12, color: "gray" }} />
      </Tooltip>
    </Stack>
  );
};

const SubscriptionPage: React.FC = () => {
  const { subscription, token } = useToken();
  const { closeAlert, showAlert } = useAlert();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [subscriptionNumbers, setSubscriptionNumbers] = useState({
    users: 0,
    projects: 0,
    sdsSearch: 0,
    sdsSave: 0,
  });
  const [pricesPerItem, setPricesPerItem] = useState<{
    users: number | null;
    projects: number | null;
    sdsSearch: number | null;
    sdsSave: number | null;
  }>({
    users: null,
    projects: null,
    sdsSearch: null,
    sdsSave: null,
  });

  useEffect(() => {
    setSubscriptionNumbers({
      projects: subscription?.usage?.projects.limit || 0,
      users: subscription?.usage?.users.limit || 0,
      sdsSave: subscription?.usage?.sdsSave.limit || 0,
      sdsSearch: subscription?.usage?.sdsSearch.limit || 0,
    });
    setPricesPerItem({
      users: subscription?.usage?.users.perItemPrice || null,
      projects: subscription?.usage?.projects.perItemPrice || null,
      sdsSearch: subscription?.usage?.sdsSearch.perItemPrice || null,
      sdsSave: subscription?.usage?.sdsSave.perItemPrice || null,
    });
  }, [subscription]);

  useEffect(() => {
    if (searchParams.get("success") === "true") {
      showAlert(
        "Payment successful! Your subscription will be updated shortly.",
        "success",
        5000,
      );
    } else if (searchParams.get("canceled") === "true") {
      showAlert("Payment was canceled. Please try again.", "error", 5000);
    }
  }, [searchParams, showAlert]);

  const handleCheckout = async () => {
    closeAlert();
    setLoading(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/subscriptions/create-checkout-session`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        return showAlert(data.message, "error");
      }

      if (!data.url) {
        return showAlert("No checkout URL received", "error");
      }
      window.location.href = data.url;
    } catch (err) {
      showAlert(
        err instanceof Error ? err.message : "An error occurred",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRequestNewPrice = async () => {
    closeAlert();
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/subscriptions/request`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(subscriptionNumbers),
      });

      const data = await response.json();

      if (!response.ok) {
        return showAlert(data.message, "error");
      }

      setPricesPerItem({
        users: null,
        projects: null,
        sdsSearch: null,
        sdsSave: null,
      });

      showAlert(data.message, "success");
    } catch (err) {
      showAlert(
        err instanceof Error ? err.message : "An error occurred",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Box
        sx={{
          p: 2.5,
          mb: 3,
          backgroundColor: "secondary.light",
          borderRadius: 1,
        }}
      >
        {subscription?.status === "trial" && (
          <>
            <Typography variant="subtitle1" fontWeight={600} gutterBottom>
              Free Trial
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Trial ends in{" "}
              {Math.ceil(
                (new Date(subscription?.subscriptionEndsAt).getTime() -
                  Date.now()) /
                  (1000 * 60 * 60 * 24),
              )}{" "}
              days (
              {dayjs(subscription?.subscriptionEndsAt).format("DD/MM/YYYY")})
            </Typography>
          </>
        )}

        {subscription?.status === "active" && (
          <Typography variant="body2" color="text.secondary">
            Renewal Date:{" "}
            {new Date(subscription?.subscriptionEndsAt).toLocaleDateString()}
          </Typography>
        )}

        {subscription?.status === "expired" && (
          <Typography
            variant="subtitle1"
            fontWeight={600}
            gutterBottom
            color="error"
          >
            Subscription Expired
          </Typography>
        )}
      </Box>

      {subscription?.status !== "expired" && (
        <Box
          sx={{
            p: 2.5,
            mb: 3,
            backgroundColor: "secondary.light",
            borderRadius: 1,
          }}
        >
          <Typography
            variant="subtitle1"
            fontWeight={600}
            gutterBottom
            sx={{ mb: 2 }}
          >
            Usage Overview
          </Typography>
          <TableContainer
            component={Paper}
            sx={{
              border: "1px solid #e5e7eb",
              boxShadow: "none",
              overflowX: "scroll",
            }}
          >
            <Table
              sx={{
                minWidth: 700,
              }}
            >
              <TableHead>
                <TableRow
                  sx={{
                    backgroundColor: "#1e293b",
                    "& th": {
                      color: "white",
                      fontWeight: 600,
                      py: 1.5,
                    },
                  }}
                >
                  <TableCell>Metric</TableCell>
                  <TableCell align="center">Current</TableCell>
                  <TableCell align="center">Total</TableCell>
                  <TableCell align="center">Price / Item</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[
                  {
                    label: "Users",
                    key: "users" as const,
                    min: 5,
                    used: subscription?.usage?.users.used,
                  },
                  {
                    label: "Projects",
                    key: "projects" as const,
                    min: 1,
                    used: subscription?.usage?.projects.used,
                  },
                  {
                    label: "SDS Searches (Monthly)",
                    key: "sdsSearch" as const,
                    min: 20,
                    used: subscription?.usage.sdsSearch.used || 0,
                  },
                  {
                    label: "SDS Saves (Monthly)",
                    key: "sdsSave" as const,
                    min: 0,
                    used: subscription?.usage.sdsSave.used || 0,
                  },
                ].map((metric) => (
                  <TableRow
                    key={metric.key}
                    sx={{
                      "&:nth-of-type(even)": { backgroundColor: "#f9fafb" },
                    }}
                  >
                    <TableCell>{metric.label}</TableCell>
                    <TableCell align="center">{metric.used}</TableCell>
                    <TableCell align="center">
                      <TextField
                        value={subscriptionNumbers[metric.key]}
                        sx={{
                          maxWidth: 100,
                          input: {
                            textAlign: "center",
                            px: 1,
                          },
                        }}
                        type="number"
                        slotProps={{
                          htmlInput: {
                            min: metric.min,
                          },
                        }}
                        size="small"
                        onChange={(e) => {
                          setSubscriptionNumbers((prev) => ({
                            ...prev,
                            [metric.key]: Number(e.target.value),
                          }));
                        }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      {pricesPerItem[metric.key] || <NotSetYet />}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Button
            variant="contained"
            sx={{ mt: 2 }}
            fullWidth
            onClick={handleRequestNewPrice}
            disabled={loading}
          >
            Request new price per item
          </Button>
        </Box>
      )}

      {subscription?.status != "active" && (
        <Stack
          alignItems="center"
          sx={{
            p: 2.5,
            mb: 3,
            backgroundColor: "secondary.light",
            borderRadius: 1,
          }}
        >
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Manage Subscription
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Complete your payment to continue service.
          </Typography>

          {subscription?.status === "trial" && (
            <Button
              variant="contained"
              size="large"
              onClick={handleCheckout}
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} /> : null}
            >
              {loading ? "Processing..." : "Pay for your subscription"}
            </Button>
          )}

          {subscription?.status === "expired" && (
            <Button
              variant="contained"
              size="large"
              onClick={handleCheckout}
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} /> : null}
            >
              {loading ? "Processing..." : "Renew subscription"}
            </Button>
          )}
        </Stack>
      )}
      <Box sx={{ mt: 3 }}>
        <FormControlLabel
          control={<Checkbox size="small" />}
          label={
            <Typography fontSize={12} color="text.secondary">
              I confirm that I understand and accept that subscription
              cancellations or{" "}
              <Typography
                fontSize={12}
                component="span"
                sx={{
                  color: "secondary.main",
                  textDecoration: "underline",
                }}
              >
                upgrades / downgrades cannot be
              </Typography>{" "}
              applied during the current billing period. Changes will begin next
              month, and all paid fees are non-refundable.
            </Typography>
          }
        />
      </Box>
    </>
  );
};

export default SubscriptionPage;
