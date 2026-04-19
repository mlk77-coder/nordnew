import {
  AddRounded,
  Delete,
  EditRounded,
  SaveRounded,
} from "@mui/icons-material";
import {
  Button,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { API_BASE_URL } from "../../API_URL";
import { useToken } from "../../context/TokenContext";
import { FormType } from "../../types/Form";

const DiscussionItems = ({
  form,
  setForm,
  editForm,
}: {
  form: FormType;
  setForm: Dispatch<SetStateAction<FormType>>;
  editForm?: FormType;
}) => {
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

  useEffect(() => {
    if (!form.participants && editForm) {
      setForm((prev) => ({
        ...prev,
        tasks: editForm.tasks,
      }));
    }
  }, [editForm, form.participants, setForm]);

  return (
    <>
      <Stack width={1} alignItems="end">
        <Button
          variant="contained"
          onClick={() => {
            setForm((prev) => ({
              ...prev,
              tasks: [
                ...((prev.tasks as FormType[]) || []),
                {
                  title: "",
                  responsible: "",
                },
              ],
            }));
          }}
          sx={{
            gap: 1,
            py: 1,
            px: 2,
            mb: 2,
          }}
        >
          New task
          <AddRounded />
        </Button>
        <Stack gap={2} width={1}>
          {(form.tasks as FormType[])?.map((task, index) => (
            <Task
              key={index}
              users={users}
              index={index}
              title={task.title as string}
              responsible={task.responsible as string}
              comments={task.comments as string[]}
              setForm={setForm}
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
  setForm,
  index,
}: {
  users: { [key: string]: string } | null;
  title: string;
  responsible: string;
  comments: string[];
  setForm: Dispatch<SetStateAction<FormType>>;
  index: number;
}) => {
  const [isEditing, setIsEditing] = useState(!title || !responsible);
  const [tmpData, setTmpData] = useState<{
    title: string;
    responsible: string;
  }>({
    title: title,
    responsible: responsible,
  });
  const [newComment, setNewComment] = useState("");
  const [editingCommentIndex, setEditingCommentIndex] = useState<number | null>(
    null,
  );
  const [editingCommentText, setEditingCommentText] = useState("");

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    setForm((prev) => ({
      ...prev,
      tasks: [
        ...((prev.tasks as FormType[]) || []).map((task, i) =>
          i === index
            ? {
                ...task,
                comments: [
                  ...((task.comments as string[]) || []),
                  newComment.trim(),
                ],
              }
            : task,
        ),
      ],
    }));
    setNewComment("");
  };

  const handleDeleteComment = (commentIndex: number) => {
    setForm((prev) => ({
      ...prev,
      tasks: [
        ...((prev.tasks as FormType[]) || []).map((task, i) =>
          i === index
            ? {
                ...task,
                comments: (task.comments as string[]).filter(
                  (_, idx) => idx !== commentIndex,
                ),
              }
            : task,
        ),
      ],
    }));
  };

  const handleEditComment = (commentIndex: number) => {
    setEditingCommentIndex(commentIndex);
    setEditingCommentText(comments[commentIndex]);
  };

  const handleSaveEdit = () => {
    if (!editingCommentText.trim()) return;

    setForm((prev) => ({
      ...prev,
      tasks: [
        ...((prev.tasks as FormType[]) || []).map((task, i) =>
          i === index
            ? {
                ...task,
                comments: (task.comments as string[]).map((comment, idx) =>
                  idx === editingCommentIndex
                    ? editingCommentText.trim()
                    : comment,
                ),
              }
            : task,
        ),
      ],
    }));
    setEditingCommentIndex(null);
    setEditingCommentText("");
  };

  const handleCancelEdit = () => {
    setEditingCommentIndex(null);
    setEditingCommentText("");
  };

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
      <Button
        variant="contained"
        sx={{
          position: "absolute",
          top: 20,
          right: 20,
          gap: 1,
        }}
        onClick={() => {
          if (!tmpData.title || !tmpData.responsible) return;
          if (isEditing) {
            setForm((prev) => ({
              ...prev,
              tasks: [
                ...((prev.tasks as FormType[]) || []).map((task, i) =>
                  i === index
                    ? {
                        title: tmpData.title,
                        responsible: tmpData.responsible,
                      }
                    : task,
                ),
              ],
            }));
          }
          setIsEditing((prev) => !prev);
        }}
      >
        {isEditing ? (
          <>
            Save <SaveRounded sx={{ fontSize: 15 }} />
          </>
        ) : (
          <>
            Edit <EditRounded sx={{ fontSize: 15 }} />
          </>
        )}
      </Button>
      <Stack direction="row" gap={1} alignItems="center" height={40}>
        <Typography>Task title: </Typography>
        {isEditing ? (
          <TextField
            sx={{
              width: 200,
            }}
            size="small"
            value={tmpData.title}
            onChange={(e) => setTmpData({ ...tmpData, title: e.target.value })}
          />
        ) : (
          <Typography>{title}</Typography>
        )}
      </Stack>
      <Stack direction="row" gap={1} alignItems="center" mt={1} height={40}>
        <Typography>Responsible: </Typography>
        {isEditing ? (
          <Select
            sx={{
              width: 200,
            }}
            size="small"
            value={tmpData.responsible}
            onChange={(e) =>
              setTmpData({ ...tmpData, responsible: e.target.value })
            }
          >
            {users &&
              Object.entries(users).map(([key, value]) => (
                <MenuItem key={key} value={key}>
                  {value}
                </MenuItem>
              ))}
          </Select>
        ) : (
          <Typography>{users?.[responsible] || "Responsible"}</Typography>
        )}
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
                  {editingCommentIndex === commentIndex ? (
                    <Stack gap={1}>
                      <TextField
                        multiline
                        rows={2}
                        value={editingCommentText}
                        onChange={(e) => setEditingCommentText(e.target.value)}
                        size="small"
                        fullWidth
                      />
                      <Stack direction="row" gap={1}>
                        <Button
                          variant="contained"
                          size="small"
                          onClick={handleSaveEdit}
                          disabled={!editingCommentText.trim()}
                        >
                          Save
                        </Button>
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={handleCancelEdit}
                        >
                          Cancel
                        </Button>
                      </Stack>
                    </Stack>
                  ) : (
                    <>
                      <Typography variant="body2" pr={5}>
                        {comment}
                      </Typography>
                      <Stack
                        direction="row"
                        gap={1}
                        className="comment-actions"
                        sx={{
                          position: "absolute",
                          top: 8,
                          right: 8,
                        }}
                      >
                        <Button
                          size="small"
                          onClick={() => handleEditComment(commentIndex)}
                          sx={{
                            minWidth: "auto",
                            p: 0.5,
                          }}
                        >
                          <EditRounded sx={{ fontSize: 15 }} />
                        </Button>
                        <Button
                          size="small"
                          onClick={() => handleDeleteComment(commentIndex)}
                          sx={{
                            minWidth: "auto",
                            p: 0.5,
                            color: "error.main",
                          }}
                        >
                          <Delete sx={{ fontSize: 15 }} />
                        </Button>
                      </Stack>
                    </>
                  )}
                </Stack>
              ))}
            </Stack>
          )}
          <Stack gap={1} alignItems="end">
            <TextField
              fullWidth
              multiline
              rows={2}
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              sx={{
                flex: 1,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 1,
                },
              }}
              size="small"
            />
            <Button
              variant="contained"
              onClick={handleAddComment}
              disabled={!newComment.trim()}
            >
              Submit
            </Button>
          </Stack>
        </Stack>
      )}
    </Stack>
  );
};

export default DiscussionItems;
