import {
  ActionIcon,
  Button,
  Divider,
  Group,
  Paper,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { PortfolioData, PortfolioLink, PortfolioProject } from '../../../shared/types/portfolio';
import { usePortfolio } from '../../portfolio/context/portfolioContext';

function newLink(): PortfolioLink {
  return { id: crypto.randomUUID(), label: '', url: '' };
}

function newProject(): PortfolioProject {
  return { id: crypto.randomUUID(), title: '', description: '', url: '' };
}

export function PortfolioEditor() {
  const { data, updatePortfolio, resetPortfolio } = usePortfolio();

  const form = useForm<PortfolioData>({
    initialValues: data,
  });

  const dataSignature = JSON.stringify(data);
  useEffect(() => {
    form.setValues(data);
    // dataSignature captures deep changes without unstable form ref in deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataSignature]);

  return (
    <Paper shadow="xs" p="md" radius="md" maw={720} mx="auto">
      <Stack gap="lg">
        <div>
          <Title order={2}>Edit your portfolio</Title>
          <Text size="sm" c="dimmed" mt={4}>
            Changes save to this browser (localStorage). Open{' '}
            <Link to="/portfolio">/portfolio</Link> to see the public page—style it in{' '}
            <code>src/features/portfolio-display/styles/portfolio.css</code>.
          </Text>
        </div>

        <form
          onSubmit={form.onSubmit((values) => {
            updatePortfolio(values);
          })}
        >
          <Stack gap="md">
            <TextInput label="Full name" required {...form.getInputProps('fullName')} />
            <TextInput label="Headline" required {...form.getInputProps('headline')} />
            <Textarea label="Bio" minRows={4} {...form.getInputProps('bio')} />
            <TextInput label="Email" type="email" {...form.getInputProps('email')} />

            <Divider label="Links" labelPosition="left" />
            <Stack gap="sm">
              {form.values.links.map((link, index) => (
                <Group key={link.id} align="flex-end" wrap="nowrap" grow>
                  <TextInput label="Label" {...form.getInputProps(`links.${index}.label`)} />
                  <TextInput label="URL" {...form.getInputProps(`links.${index}.url`)} />
                  <ActionIcon
                    aria-label="Remove link"
                    color="red"
                    variant="light"
                    onClick={() => form.removeListItem('links', index)}
                  >
                    ×
                  </ActionIcon>
                </Group>
              ))}
              <Button
                type="button"
                variant="light"
                onClick={() => form.insertListItem('links', newLink())}
              >
                Add link
              </Button>
            </Stack>

            <Divider label="Skills (one field = one skill)" labelPosition="left" />
            <Stack gap="sm">
              {form.values.skills.map((_, index) => (
                <Group key={`skill-${index}`} align="flex-end" wrap="nowrap" grow>
                  <TextInput label={`Skill ${index + 1}`} {...form.getInputProps(`skills.${index}`)} />
                  <ActionIcon
                    aria-label="Remove skill"
                    color="red"
                    variant="light"
                    onClick={() => form.removeListItem('skills', index)}
                  >
                    ×
                  </ActionIcon>
                </Group>
              ))}
              <Button
                type="button"
                variant="light"
                onClick={() => form.insertListItem('skills', '', form.values.skills.length)}
              >
                Add skill
              </Button>
            </Stack>

            <Divider label="Projects" labelPosition="left" />
            <Stack gap="md">
              {form.values.projects.map((project, index) => (
                <Paper key={project.id} withBorder p="sm" radius="sm">
                  <Stack gap="sm">
                    <TextInput label="Title" {...form.getInputProps(`projects.${index}.title`)} />
                    <Textarea
                      label="Description"
                      minRows={3}
                      {...form.getInputProps(`projects.${index}.description`)}
                    />
                    <TextInput label="URL" {...form.getInputProps(`projects.${index}.url`)} />
                    <Group justify="flex-end">
                      <Button
                        type="button"
                        color="red"
                        variant="light"
                        onClick={() => form.removeListItem('projects', index)}
                      >
                        Remove project
                      </Button>
                    </Group>
                  </Stack>
                </Paper>
              ))}
              <Button type="button" variant="light" onClick={() => form.insertListItem('projects', newProject())}>
                Add project
              </Button>
            </Stack>

            <Group justify="space-between" mt="md">
              <Button type="button" variant="default" onClick={resetPortfolio}>
                Reset to sample data
              </Button>
              <Button type="submit">Save portfolio</Button>
            </Group>
          </Stack>
        </form>
      </Stack>
    </Paper>
  );
}
