import React from "react";
import { useDisclosure } from "@mantine/hooks";
import { Link } from "react-router-dom";
import {
  Group,Button,Stack,
  Title,
  Text,
  Badge,
  SimpleGrid,
  Card,
  Container,
  Modal,
} from "@mantine/core";
import {
  IconWallet,
  IconTrendingDown,
  IconTrendingUp,
 
} from "@tabler/icons-react";

export default function DashboardLayout() {
  const [opened, { open, close }] = useDisclosure(false);
  return (
    <>
      
    <Group justify="space-between" bg= "gray.1" mb="xl" >
        <Stack gap={0}>
          <Title order={2}>Progress Mate Dashboard</Title>
          <Text c="dimmed">Track your projects and manage funds efficiently</Text>
        </Stack>
        <Button component={Link} to="/transactions" color="blue">
        Go to Transactions
      </Button>
        <Badge size="lg" color="blue">
          0 projects
        </Badge>
      </Group>

      {/* first grid */}
      <Container size="lg" py="xl">
      <SimpleGrid cols={3} spacing="md" >
        <Card withBorder radius="md" p="md" bg="gray.1" h={140}>
          <Text fw={500}>Total Income</Text>
          <Group justify="space-between" mt="sm">
            <Text size="lg" fw={600}>
              $0
            </Text>
            <IconTrendingUp size={24} color="green" />
          </Group>
        </Card>

        <Card withBorder radius="md" p="md" bg="gray.1" h={140}>
          <Text fw={500}>Total Expenses</Text>
          <Group justify="space-between" mt="sm">
            <Text size="lg" fw={600}>
              $0
            </Text>
            <IconTrendingDown size={24} color="red" />
          </Group>
        </Card>

        <Card withBorder radius="md" p="md" bg="gray.1" h={140}>
          <Text fw={500}>Balance</Text>
          <Group justify="space-between" mt="sm">
            <Text size="lg" fw={600}>
              $0
            </Text>
            <IconWallet size={24} color="teal" />
          </Group>
        </Card>
      </SimpleGrid>

      {/* second grid */}
      <SimpleGrid cols={2} spacing="md" mt="xl"  >
        <Card withBorder radius="md" p="md" bg="gray.1" h={210}>
          <Text fw={500}>Financial Overview</Text>
        </Card>
        <Card withBorder radius="md" p="md" bg="gray.1" h={210}>
          <Text fw={500}>Project Status</Text>
        </Card>
      </SimpleGrid>
      {/* second grid */}
      <SimpleGrid cols={2} spacing="md" mt="xl"  >
        <Card withBorder radius="md" p="md" bg="gray.1" h={210}>
          <Text fw={500}>Expense Breakdown</Text>
        </Card>
        <Card withBorder radius="md" p="md" bg="gray.1" h={210}>
          <Text fw={500}>Recent Transactions</Text>
        </Card>
      </SimpleGrid>
      {/* third grid */}
      <SimpleGrid cols={1} spacing="md" mt="xl"  >
        <Card withBorder radius="md" p="md" bg="gray.1" mb="xl" h={400} >
          
        <Stack gap={0}>
          <Title order={2}>Projects</Title>
          </Stack>
          
        <Modal opened={opened} onClose={close} title="Authentication" centered>
        {/* Modal content */}
      </Modal>

      <Button variant="default" onClick={open}>
        + Add Project
      </Button>
      
      </Card>
        
      </SimpleGrid>
      </Container>
    </>
  );
}
