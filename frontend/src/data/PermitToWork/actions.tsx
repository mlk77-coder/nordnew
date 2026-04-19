import { CheckCircle, Cancel } from "@mui/icons-material";
import { API_BASE_URL } from "../../API_URL";

export const permitToWorkActions = [
  {
    name: "Approve",
    icon: <CheckCircle />,
    color: "success",
    onClick: async (id: number, token: string, showAlert: any, refresh: any) => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/permit-to-work/${id}/status`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ status: "approved" }),
          }
        );

        const data = await response.json();

        if (response.ok) {
          showAlert(data.message || "Permit approved successfully", "success");
          refresh();
        } else {
          showAlert(data.message || "Failed to approve permit", "error");
        }
      } catch (error) {
        console.error("Error approving permit:", error);
        showAlert("Failed to approve permit", "error");
      }
    },
    condition: (row: any) => row.status === "pending",
  },
  {
    name: "Reject",
    icon: <Cancel />,
    color: "error",
    onClick: async (id: number, token: string, showAlert: any, refresh: any) => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/permit-to-work/${id}/status`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ status: "rejected" }),
          }
        );

        const data = await response.json();

        if (response.ok) {
          showAlert(data.message || "Permit rejected successfully", "success");
          refresh();
        } else {
          showAlert(data.message || "Failed to reject permit", "error");
        }
      } catch (error) {
        console.error("Error rejecting permit:", error);
        showAlert("Failed to reject permit", "error");
      }
    },
    condition: (row: any) => row.status === "pending",
  },
];
