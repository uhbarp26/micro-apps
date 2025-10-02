import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from '../components/DataTable';
import { Edit, Trash2, Eye } from 'lucide-react';

const meta = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A comprehensive data table component with search, filtering, sorting, and export capabilities.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data
const sampleData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active', joinDate: '2023-01-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active', joinDate: '2023-02-20' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive', joinDate: '2023-03-10' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Moderator', status: 'Active', joinDate: '2023-04-05' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'User', status: 'Pending', joinDate: '2023-05-12' },
];

const columns = [
  { 
    key: 'name' as keyof typeof sampleData[0], 
    label: 'Name', 
    sortable: true, 
    filterable: true 
  },
  { 
    key: 'email' as keyof typeof sampleData[0], 
    label: 'Email', 
    sortable: true, 
    filterable: true 
  },
  { 
    key: 'role' as keyof typeof sampleData[0], 
    label: 'Role', 
    sortable: true, 
    filterable: true,
    render: (value: string) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        value === 'Admin' ? 'bg-red-100 text-red-800' :
        value === 'Moderator' ? 'bg-yellow-100 text-yellow-800' :
        'bg-blue-100 text-blue-800'
      }`}>
        {value}
      </span>
    )
  },
  { 
    key: 'status' as keyof typeof sampleData[0], 
    label: 'Status', 
    sortable: true, 
    filterable: true,
    render: (value: string) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        value === 'Active' ? 'bg-green-100 text-green-800' :
        value === 'Inactive' ? 'bg-gray-100 text-gray-800' :
        'bg-orange-100 text-orange-800'
      }`}>
        {value}
      </span>
    )
  },
  { 
    key: 'joinDate' as keyof typeof sampleData[0], 
    label: 'Join Date', 
    sortable: true,
    render: (value: string) => new Date(value).toLocaleDateString()
  },
];

export const Default: Story = {
  args: {
    data: sampleData,
    columns,
    title: 'Users',
    subtitle: 'Manage your team members',
  },
};

export const WithRowActions: Story = {
  args: {
    data: sampleData,
    columns,
    title: 'Users with Actions',
    subtitle: 'Click on row actions to perform operations',
    rowActions: [
      {
        label: 'View',
        icon: <Eye className="w-4 h-4" />,
        onClick: (row) => alert(`Viewing ${row.name}`),
      },
      {
        label: 'Edit',
        icon: <Edit className="w-4 h-4" />,
        onClick: (row) => alert(`Editing ${row.name}`),
      },
      {
        label: 'Delete',
        icon: <Trash2 className="w-4 h-4" />,
        onClick: (row) => alert(`Deleting ${row.name}`),
        variant: 'destructive' as const,
      },
    ],
  },
};

export const Compact: Story = {
  args: {
    data: sampleData,
    columns,
    title: 'Compact Table',
    compact: true,
  },
};

export const NoSearch: Story = {
  args: {
    data: sampleData,
    columns,
    title: 'Table without Search',
    searchable: false,
  },
};

export const NoFilters: Story = {
  args: {
    data: sampleData,
    columns,
    title: 'Table without Filters',
    filterable: false,
  },
};

export const NoExport: Story = {
  args: {
    data: sampleData,
    columns,
    title: 'Table without Export',
    exportable: false,
  },
};

export const Loading: Story = {
  args: {
    data: [],
    columns,
    title: 'Loading Table',
    loading: true,
  },
};

export const Empty: Story = {
  args: {
    data: [],
    columns,
    title: 'Empty Table',
    emptyMessage: 'No users found. Add some users to get started.',
  },
};