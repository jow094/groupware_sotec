"use client";

import styles from "./TitleBar.module.css";
import RemoveIcon from "@mui/icons-material/Remove";
import CropSquareIcon from "@mui/icons-material/CropSquare";
import FilterNoneIcon from "@mui/icons-material/FilterNone";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useState } from "react";

export default function TitleBar() {
  const [isMax, setIsMax] = useState(false);

  const handleMinimize = () => {
    window.electronAPI?.minimize();
  };

  const handleMaximize = () => {
    window.electronAPI?.maximize();
  };

  const handleClose = () => {
    window.electronAPI?.close();
  };

  useEffect(() => {
    const checkMaximized = async () => {
      const result = await window.electronAPI?.isMaximized();
      setIsMax(result ?? false);
    };

    checkMaximized();

    const offMax = window.electronAPI?.onMaximized(() => setIsMax(true));
    const offUnmax = window.electronAPI?.onUnmaximized(() => setIsMax(false));

    return () => {
      offMax?.();
      offUnmax?.();
    };
  }, []);

  return (
    <div className={styles.titleBar}>
      <div className={styles.titleDragArea}>
        <span>Sotec_group_ware</span>
      </div>

      <div className={styles.titleButtons}>
        <button onClick={handleMinimize}>
          <RemoveIcon fontSize="small" />
        </button>
        <button onClick={handleMaximize}>
          {isMax ? (
            <FilterNoneIcon fontSize="small" />
          ) : (
            <CropSquareIcon fontSize="small" />
          )}
        </button>
        <button onClick={handleClose}>
          <CloseIcon fontSize="small" />
        </button>
      </div>
    </div>
  );
}
