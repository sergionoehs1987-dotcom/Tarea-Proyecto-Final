import { useEffect } from "react";
export default function useDocumentTitle(title, options = { suffix: " | Sitio" }) {
useEffect(() => {
if (!title) return;
const prev = document.title;
document.title = `${title}${options?.suffix ?? ""}`;
return () => { document.title = prev; };
}, [title, options?.suffix]);
}