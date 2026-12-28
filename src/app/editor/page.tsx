import { Suspense } from "react";
import { LogoEditorWorkspace } from "@/components/editor/LogoEditorWorkspace";

export default function EditorPage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center bg-slate-50 text-sm text-slate-500">
          Loading LogoForge Studio...
        </div>
      }
    >
      <LogoEditorWorkspace />
    </Suspense>
  );
}
