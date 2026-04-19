import { Grid2 as Grid } from "@mui/material";
import YouTube from "react-youtube";

const videos = [
  "kXCmaoPitx8",
  "quHdJbK4PgQ",
  "yUqH6A-CJkw",
  "k3vhQAqDknA",
  "8cFOpXIM5W0",
  "i-aI244nBTM",
  "uR9TWRtroH4",
  "2ZOyUgDbItI",
  "t0vqj4wEyvc",
  "GK1DKnnEy2A",
  "mVwVBfuKiBY",
  "ovFMTiPL-zM",
  "rEYZFkf-aIU",
  "6aI_TkUz7_I",
  "qmpUVfMGaE4",
  "KeP-uaiA7pk",
  "bFStHslW9NM",
  "38U2Ki2UBIg",
  "_VnaU8t2b4s",
  "J2rlT44jQ1w",
];

const Videos = () => {
  return (
    <>
      <Grid container spacing={2}>
        {videos.map((id, i) => (
          <Grid
            size={6}
            sx={{
              iframe: {
                width: 1,
                height: "unset",
                aspectRatio: "16/9",
              },
            }}
            key={i}
          >
            <YouTube videoId={id} />
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default Videos;
