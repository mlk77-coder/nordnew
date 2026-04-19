import { Grid2, Stack, Typography } from "@mui/material";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { API_BASE_URL } from "../../API_URL";
import { useToken } from "../../context/TokenContext";
import { FormType } from "../../types/Form";
import SignField from "../Inputs/SignField";

const SignOffs = ({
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
    if (editForm?.participants) {
      (editForm.participants as FormType[]).forEach((participant) => {
        setForm((prev) =>
          participant.id &&
          editForm[`signature_${participant.id}`] &&
          form[`signature_${participant.id}`] === undefined
            ? {
                ...prev,
                [`signature_${participant.id}`]:
                  editForm[`signature_${participant.id}`],
              }
            : prev,
        );
      });
    }
  }, [editForm, setForm, form]);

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

  const handleSignatureChange = (
    participantId: number,
    files: FileList | string | null,
  ) => {
    setForm((prev) => ({
      ...prev,
      [`signature_${participantId}`]: files,
    }));
  };

  const handleSignatureClear = (participantId: number) => {
    setForm((prev) => {
      Object.keys(prev).forEach((key) => {
        if (key.includes(`signature_${participantId}`)) delete prev[key];
      });
      return { ...prev };
    });
  };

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
          <SignField
            key={i}
            value={form[`signature_${participant.id}`] as FileList | string}
            onChange={(files) =>
              handleSignatureChange(participant.id as number, files)
            }
            onClear={() => handleSignatureClear(participant.id as number)}
            label={`${participant.position as string}: ${participant.name as string}`}
          />
        ))}
      </Grid2>
    </Grid2>
  );
};

export default SignOffs;
