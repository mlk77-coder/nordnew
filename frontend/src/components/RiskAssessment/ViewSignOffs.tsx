import { Grid2, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { API_BASE_URL, UPLOADS_FILE_BASE_URL } from "../../API_URL";
import { useToken } from "../../context/TokenContext";
import { FormType } from "../../types/Form";

const ViewSignOffs = ({ form }: { form: FormType }) => {
  const [users, setUsers] = useState<{ [key: string]: string } | null>(null);
  const { activeProject, token } = useToken();

  useEffect(() => {
    if (users) return;
    (async () => {
      const res = await fetch(
        `${API_BASE_URL}/users?projectId=${activeProject?.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const data = await res.json();
      const u: { [key: string]: string } = {};
      data.forEach((item: { id: string; fullname: string }) => {
        u[item.id] = item.fullname;
      });
      setUsers(u);
    })();
  }, [activeProject?.id, token, users]);

  const participants = ((form?.participants as FormType[]) || []).map(
    (item: FormType) => ({
      ...item,
      name: users?.[item.name as string],
      id: item.id,
      position: item.position,
    }),
  );

  if (participants.length === 0) {
    return (
      <Stack width={1} alignItems="center" py={4}>
        <Typography color="text.secondary">
          No participants added yet. Please add participants first.
        </Typography>
      </Stack>
    );
  }

  return (
    <Grid2 size={12}>
      <Grid2 container width={1} spacing={2}>
        {participants.map((participant, i) => (
          <Grid2
            size={{ xs: 12, md: 6 }}
            sx={{
              img: {
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 1,
                overflow: "hidden",
                bgcolor: "background.paper",
                mb: 2,
              },
            }}
            key={i}
          >
            <Stack direction="column">
              <Typography variant="subtitle1" fontWeight={500}>
                {`${participant.position as string}: ${participant.name as string}`}
              </Typography>
              <img
                src={`${UPLOADS_FILE_BASE_URL}/${form[`signature_${participant.id}`] as string}`}
                alt={`${participant.position as string}: ${participant.name as string}`}
              />
            </Stack>
          </Grid2>
        ))}
      </Grid2>
    </Grid2>
  );
};

export default ViewSignOffs;
