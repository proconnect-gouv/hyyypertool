export function SelectAllMembers() {
  return (
    <input
      aria-label="Sélectionner tous les membres"
      type="checkbox"
      onChange={(event) => {
        const input = event.currentTarget as HTMLInputElement;
        const { checked } = input;
        input
          .closest("table")
          ?.querySelectorAll<HTMLInputElement>('input[name="user_id"]')
          .forEach((member) => {
            member.checked = checked;
          });
      }}
    />
  );
}
