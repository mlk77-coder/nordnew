import { Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "../../API_URL";
import { useToken } from "../../context/TokenContext";
import { FormType } from "../../types/Form";

const ViewDiscussionItems = ({ form }: { form: FormType }) => {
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

  return (
    <>
      <Stack width={1} alignItems="end">
        <Stack gap={2} width={1}>
          {(form.tasks as FormType[])?.map((task, index) => (
            <Task
              key={index}
              users={users}
              title={task.title as string}
              responsible={task.responsible as string}
              comments={task.comments as string[]}
            />
          ))}
        </Stack>
      </Stack>
    </>
  );
};

const Task = ({
  users,
  title,
  responsible,
  comments,
}: {
  users: { [key: string]: string } | null;
  title: string;
  responsible: string;
  comments: string[];
}) => {
  return (
    <Stack
      width={1}
      sx={{
        bgcolor: "white",
        p: 2,
        borderRadius: 1,
        position: "relative",
      }}
    >
      <Stack direction="row" gap={1} alignItems="center" height={40}>
        <Typography>Task title: </Typography>
        <Typography>{title}</Typography>
      </Stack>
      <Stack direction="row" gap={1} alignItems="center" mt={1} height={40}>
        <Typography>Responsible: </Typography>
        <Typography>{users?.[responsible] || "Responsible"}</Typography>
      </Stack>

      {/* Comments Section - Only show if task has title and responsible */}
      {title && responsible && (
        <Stack mt={2}>
          <Typography variant="subtitle2" fontWeight="bold" mb={1}>
            Comments
          </Typography>

          {/* Existing Comments */}
          {comments && comments.length > 0 && (
            <Stack gap={1} mb={2}>
              {comments.map((comment, commentIndex) => (
                <Stack
                  key={commentIndex}
                  sx={{
                    bgcolor: "#f5f5f5",
                    p: 1.5,
                    borderRadius: 1,
                    border: "1px solid #e0e0e0",
                    position: "relative",
                  }}
                >
                  <Typography variant="body2">{comment}</Typography>
                </Stack>
              ))}
            </Stack>
          )}
        </Stack>
      )}
    </Stack>
  );
};

export default ViewDiscussionItems;
