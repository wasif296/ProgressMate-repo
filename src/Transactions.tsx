import { Button, Title, Stack } from "@mantine/core";

export default function Transactions({ goBack }: { goBack: () => void }) {
  return (
    <Stack align="center" justify="center" h="100vh">
      <Title order={2}>Transactions Page</Title>
      <Button variant="default" onClick={goBack}>
        Back to Dashboard
      </Button>
    </Stack>
  );
}
