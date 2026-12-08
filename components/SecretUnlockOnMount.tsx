"use client";

import { useEffect } from "react";
import { unlockSecret, type SecretId } from "@/lib/secrets";

export default function SecretUnlockOnMount({ id }: { id: SecretId }) {
  useEffect(() => {
    unlockSecret(id);
  }, [id]);

  return null;
}
