import React from "react";
import PropTypes from "prop-types";

export default function ArtistCredit({ artist }) {
  return (
    <div className={`absolute bottom-0 z-1 flex w-full justify-center`}>
      <p className={`font-orbit text-xs text-white`}>
        Artwork By{" "}
        <a
          className={`underline`}
          href={artist.website}
          target="_blank"
          rel="noreferrer"
        >
          {artist.name}
        </a>
      </p>
    </div>
  );
}

ArtistCredit.propTypes = {
  artist: PropTypes.object,
};
