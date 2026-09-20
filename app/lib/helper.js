// Helper function to convert entries to markdown
export function entriesToMarkdown(entries, type) {
  if (!entries?.length) return "";

  return (
    `## ${type}\n\n` +
    entries
      .map((entry) => {
        const dateRange = entry.current
          ? `${entry.startDate} - Present`
          : `${entry.startDate} - ${entry.endDate}`;

        if (type === "Education") {
          return `### ${entry.title} - ${entry.organization}\n${dateRange}\n\n${entry.description}`;
        }

        if (type === "Projects") {
          const linkPart = entry.link ? ` | [Project Link](${entry.link})` : "";
          const orgPart = entry.organization ? ` (${entry.organization})` : "";
          return `### ${entry.title}${orgPart}${linkPart}\n${dateRange}\n\n${entry.description}`;
        }

        return `### ${entry.title} @ ${entry.organization}\n${dateRange}\n\n${entry.description}`;
      })
      .join("\n\n")
  );
}
