import { useState, useEffect } from "react";
import { 
  Button, 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  CircularProgress,
  Alert,
  List,
  ListItem,
  ListItemText
} from "@mui/material";
import { Launch } from "@mui/icons-material";
import { API_BASE_URL } from "../API_URL";
import { useToken } from "../context/TokenContext";

const SharePointViewer = () => {
  const { token } = useToken();
  const [loading, setLoading] = useState(false);
  const [sharepointInfo, setSharepointInfo] = useState<any>(null);
  const [error, setError] = useState<string>("");
  const [setupLoading, setSetupLoading] = useState(false);
  const [setupResult, setSetupResult] = useState<any>(null);

  const fetchSharepointInfo = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/companies/sharepoint/info`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error("Failed to fetch SharePoint info");
      }
      
      const data = await response.json();
      setSharepointInfo(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const setupSharepointLists = async () => {
    setSetupLoading(true);
    setError("");
    setSetupResult(null);
    try {
      const response = await fetch(`${API_BASE_URL}/companies/sharepoint/auto-create`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || "Failed to setup SharePoint lists");
      }
      
      setSetupResult({
        success: data.success !== false,
        message: data.message,
        details: {
          createdLists: data.createdLists || [],
          failedLists: data.failedLists || [],
          missingLists: data.missingLists || [],
          creationBlocked: data.creationBlocked || false,
          siteId: data.siteId,
        }
      });
      // Refresh info after setup
      await fetchSharepointInfo();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      setSetupResult({
        success: false,
        message: err instanceof Error ? err.message : "Unknown error",
        details: null
      });
    } finally {
      setSetupLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchSharepointInfo();
    }
  }, [token]);

  const generateSharepointUrls = () => {
    if (!sharepointInfo?.tenantId) return [];
    
    const baseUrls = [
      `https://${sharepointInfo.tenantId}.sharepoint.com`,
      `https://tarqbakyr5.sharepoint.com`,
      `https://maherbakeer.sharepoint.com`,
      `https://bakeer.sharepoint.com`,
    ];
    
    return baseUrls.map(url => ({
      url,
      listsUrl: `${url}/lists`,
      deviationsUrl: `${url}/lists/NordSafe_Deviations`,
    }));
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Card sx={{ maxWidth: 800, margin: "20px auto" }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          SharePoint Connection Info
        </Typography>
        
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {setupResult && (
          <Alert severity={setupResult.success ? "success" : "error"} sx={{ mb: 2 }}>
            <Typography variant="subtitle2" fontWeight="bold">{setupResult.message}</Typography>
            {setupResult.details && (
              <Box sx={{ mt: 1 }}>
                {setupResult.details.createdLists?.length > 0 && (
                  <Typography variant="body2">
                    ✅ Created: {setupResult.details.createdLists.join(", ")}
                  </Typography>
                )}
                {setupResult.details.failedLists?.length > 0 && (
                  <Typography variant="body2" color="error">
                    ❌ Failed: {setupResult.details.failedLists.map((f: any) => f.name || f).join(", ")}
                  </Typography>
                )}
                {setupResult.details.missingLists?.length > 0 && (
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="body2" color="warning.main">
                      ⚠️ {setupResult.details.missingLists.length} list(s) need manual creation:
                    </Typography>
                    <Typography variant="caption" display="block" sx={{ ml: 2 }}>
                      {setupResult.details.missingLists.join(", ")}
                    </Typography>
                    {setupResult.details.creationBlocked && (
                      <Typography variant="caption" display="block" sx={{ mt: 1, color: "warning.main" }}>
                        💡 Tip: This usually means the app needs "Sites.ReadWrite.All" permission with admin consent in your Microsoft 365 tenant.
                      </Typography>
                    )}
                  </Box>
                )}
              </Box>
            )}
          </Alert>
        )}
        
        {sharepointInfo && (
          <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
              <Typography variant="h6">
                Connection Status
              </Typography>
              <Button
                variant="contained"
                color="primary"
                onClick={setupSharepointLists}
                disabled={setupLoading || !sharepointInfo.connected}
                startIcon={setupLoading ? <CircularProgress size={20} /> : null}
              >
                {setupLoading ? "Creating Lists..." : "🚀 Auto-Create SharePoint Lists"}
              </Button>
            </Box>

            <Alert severity="info" sx={{ mb: 2 }}>
              <Typography variant="body2">
                Click the button above to automatically create all required SharePoint lists. 
                This will create 10 lists (Deviations, Incidents, Risk Assessments, etc.) in your SharePoint site.
              </Typography>
            </Alert>

            <Typography>
              <strong>Connected:</strong> {sharepointInfo.connected ? "✅ Yes" : "❌ No"}
            </Typography>
            <Typography>
              <strong>Site ID:</strong> {sharepointInfo.siteId || "Not available"}
            </Typography>
            <Typography>
              <strong>Tenant ID:</strong> {sharepointInfo.tenantId || "Not available"}
            </Typography>
            
            <Typography variant="h6" sx={{ mt: 3, mb: 2 }}>
              Try These SharePoint URLs:
            </Typography>
            
            {generateSharepointUrls().map((item, index) => (
              <Box key={index} sx={{ mb: 2, p: 2, bgcolor: "#f5f5f5", borderRadius: 1 }}>
                <Typography variant="subtitle2">Option {index + 1}:</Typography>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<Launch />}
                  href={item.url}
                  target="_blank"
                  sx={{ mr: 1, mb: 1 }}
                >
                  Main Site
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<Launch />}
                  href={item.listsUrl}
                  target="_blank"
                  sx={{ mr: 1, mb: 1 }}
                >
                  All Lists
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<Launch />}
                  href={item.deviationsUrl}
                  target="_blank"
                  sx={{ mb: 1 }}
                >
                  Deviations List
                </Button>
                <Typography variant="caption" display="block">
                  {item.url}
                </Typography>
              </Box>
            ))}
            
            <Alert severity="info" sx={{ mt: 2 }}>
              <Typography variant="subtitle2">Your Deviation Data:</Typography>
              <Typography variant="body2">
                Look for <strong>NordSafe_Deviations</strong> list with your deviation (ID: 2)
              </Typography>
            </Alert>
            
            <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
              Access Instructions:
            </Typography>
            <List dense>
              {sharepointInfo.accessInstructions?.map((instruction: string, index: number) => (
                <ListItem key={index}>
                  <ListItemText primary={instruction} />
                </ListItem>
              ))}
            </List>
          </Box>
        )}
        
        <Button 
          variant="outlined" 
          onClick={fetchSharepointInfo}
          sx={{ mt: 2 }}
        >
          Refresh Info
        </Button>
      </CardContent>
    </Card>
  );
};

export default SharePointViewer;