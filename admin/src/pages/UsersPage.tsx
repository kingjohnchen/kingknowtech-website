import { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, Switch, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface UserRecord {
  id: number;
  username: string;
  email: string;
  real_name: string;
  is_active: boolean;
  is_superuser: boolean;
  roles: string[];
  created_at: string;
}

const mockUsers: UserRecord[] = [
  { id: 1, username: 'admin', email: 'admin@kingknow.com', real_name: '超级管理员', is_active: true, is_superuser: true, roles: ['超级管理员'], created_at: '2026-01-01' },
  { id: 2, username: 'editor', email: 'editor@kingknow.com', real_name: '内容编辑', is_active: true, is_superuser: false, roles: ['内容编辑'], created_at: '2026-03-15' },
  { id: 3, username: 'operator', email: 'operator@kingknow.com', real_name: '运营管理员', is_active: true, is_superuser: false, roles: ['运营管理员'], created_at: '2026-05-20' },
  { id: 4, username: 'zhangsan', email: 'zhang@kingknow.com', real_name: '张三', is_active: false, is_superuser: false, roles: ['内容编辑'], created_at: '2026-06-10' },
];

export function UsersPage() {
  const [users] = useState(mockUsers);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserRecord | null>(null);
  const [form] = Form.useForm();

  const columns: ColumnsType<UserRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '用户名', dataIndex: 'username' },
    { title: '真实姓名', dataIndex: 'real_name' },
    { title: '邮箱', dataIndex: 'email' },
    {
      title: '角色',
      dataIndex: 'roles',
      render: (roles: string[]) => roles.map((r) => <Tag key={r} color="blue">{r}</Tag>),
    },
    {
      title: '状态',
      dataIndex: 'is_active',
      render: (v: boolean) => <Tag color={v ? 'green' : 'red'}>{v ? '启用' : '禁用'}</Tag>,
    },
    {
      title: '操作',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
          {!record.is_superuser && (
            <Popconfirm title="确认删除？" onConfirm={() => message.success('已删除')}>
              <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ];

  const handleAdd = () => {
    setEditingUser(null);
    form.resetFields();
    setModalOpen(true);
  };


  const handleEdit = (user: UserRecord) => {
    setEditingUser(user);
    form.setFieldsValue({
      username: user.username,
      real_name: user.real_name,
      email: user.email,
      roles: user.roles,
      is_active: user.is_active,
    });
    setModalOpen(true);
  };
  const handleOk = async () => {
    await form.validateFields();
    message.success('操作成功');
    setModalOpen(false);
  };

  return (
    <Card
      title="用户管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>新增用户</Button>}
    >
      <Table columns={columns} dataSource={users} rowKey="id" pagination={{ pageSize: 10 }} />

      <Modal title={editingUser ? "编辑用户" : "新增用户"} open={modalOpen} onOk={handleOk} onCancel={() => setModalOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="username" label="用户名" rules={[{ required: true }]}>
            <Input placeholder="请输入用户名" />
          </Form.Item>
          <Form.Item name="real_name" label="真实姓名" rules={[{ required: true }]}>
            <Input placeholder="请输入真实姓名" />
          </Form.Item>
          <Form.Item name="email" label="邮箱" rules={[{ required: true, type: 'email' }]}>
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item name="password" label="密码" rules={[{ required: false, min: 6 }]} extra={editingUser ? "留空则不修改密码" : ""}>
            <Input.Password placeholder="请输入密码" />
          </Form.Item>
          <Form.Item name="roles" label="角色">
            <Select mode="multiple" placeholder="请选择角色">
              <Select.Option value="超级管理员">超级管理员</Select.Option>
              <Select.Option value="内容编辑">内容编辑</Select.Option>
              <Select.Option value="运营管理员">运营管理员</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="is_active" label="状态" valuePropName="checked" initialValue={true}>
            <Switch checkedChildren="启用" unCheckedChildren="禁用" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
