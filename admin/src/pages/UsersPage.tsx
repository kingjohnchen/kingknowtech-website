import { useCallback, useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, message, Popconfirm, Spin } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SettingOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import request from '@/utils/request';

interface UserRecord {
  id: number;
  username: string;
  real_name: string;
  email?: string;
  is_active: boolean;
  is_superuser: boolean;
  created_at?: string;
  roles?: { id: number; name: string; code: string }[];
}
interface RoleOption {
  id: number;
  name: string;
  code: string;
}

export function UsersPage() {
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [roleAssignUserId, setRoleAssignUserId] = useState<number | null>(null);
  const [roleAssignUserName, setRoleAssignUserName] = useState('');
  const [roles, setRoles] = useState<RoleOption[]>([]);
  const [selectedRoleId, setSelectedRoleId] = useState<number | undefined>(undefined);
  const [roleSubmitting, setRoleSubmitting] = useState(false);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res: any = await request.get('/users');
      setUsers(Array.isArray(res) ? res : (res?.items || []));
    } catch (error) {
      console.error('Load users error:', error);
      message.error('加载用户列表失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadUsers(); }, [loadUsers]);

  const columns: ColumnsType<UserRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '用户名', dataIndex: 'username' },
    { title: '姓名', dataIndex: 'real_name' },
    { title: '邮箱', dataIndex: 'email' },
    {
      title: '角色分配',
      dataIndex: 'roles',
      render: (_: any, record: UserRecord) => {
        const roleName = record.roles && record.roles.length > 0 ? record.roles.map(r => r.name).join(', ') : '';
        return (
          <Button type="link" size="small" icon={<SettingOutlined />} onClick={() => handleOpenRoleAssign(record)}>
            {roleName || '分配角色'}
          </Button>
        );
      },
    },
    { title: '状态', dataIndex: 'is_active', render: (v: boolean) => <Tag color={v ? 'green' : 'red'}>{v ? '启用' : '禁用'}</Tag> },
    {
      title: '操作',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleOpen(record)}>编辑</Button>
          <Popconfirm title="确认删除？" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleOpen = (record?: UserRecord) => {
    setEditingId(record?.id ?? null);
    form.resetFields();
    if (record) {
      form.setFieldsValue({
        username: record.username,
        real_name: record.real_name,
        email: record.email || '',
        is_active: record.is_active,
      });
    } else {
      form.setFieldsValue({ is_active: true });
    }
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      if (editingId) {
        await request.put(`/users/${editingId}`, values);
      } else {
        await request.post('/users', values);
      }
      message.success(editingId ? '用户已更新' : '用户已创建');
      setModalOpen(false);
      await loadUsers();
    } catch (error) {
      message.error('操作失败');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await request.delete(`/users/${id}`);
      message.success('已删除');
      await loadUsers();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const loadRoles = useCallback(async () => {
    try {
      const res: any = await request.get('/roles');
      setRoles(Array.isArray(res) ? res : (res?.items || []));
    } catch (error) {
      console.error('Load roles error:', error);
    }
  }, []);

  const handleOpenRoleAssign = async (record: UserRecord) => {
    setRoleAssignUserId(record.id);
    setRoleAssignUserName(record.real_name || record.username);
    setSelectedRoleId(record.roles && record.roles.length > 0 ? record.roles[0].id : undefined);
    if (roles.length === 0) await loadRoles();
    setRoleModalOpen(true);
  };

  const handleSaveRole = async () => {
    if (!roleAssignUserId || !selectedRoleId) {
      message.warning('请选择角色');
      return;
    }
    setRoleSubmitting(true);
    try {
      await request.put(`/users/${roleAssignUserId}`, { role_ids: [selectedRoleId] });
      message.success('角色分配成功');
      setRoleModalOpen(false);
      await loadUsers();
    } catch (error) {
      message.error('角色分配失败');
    } finally {
      setRoleSubmitting(false);
    }
  };

  return (
    <Card title="用户管理" extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpen()}>新增用户</Button>}>
      <Spin spinning={loading}>
        <Table columns={columns} dataSource={users} rowKey="id" pagination={{ pageSize: 10 }} />
      </Spin>
      <Modal title={editingId ? '编辑用户' : '新增用户'} open={modalOpen} width={500} onOk={handleSubmit} confirmLoading={submitting} onCancel={() => setModalOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="username" label="用户名" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input placeholder="请输入用户名" disabled={!!editingId} />
          </Form.Item>
          {!editingId && (
            <Form.Item name="password" label="密码" rules={[{ required: true, message: '请输入密码' }]}>
              <Input.Password placeholder="请输入密码" />
            </Form.Item>
          )}
          <Form.Item name="real_name" label="姓名" rules={[{ required: true, message: '请输入姓名' }]}>
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item name="email" label="邮箱"><Input placeholder="请输入邮箱" /></Form.Item>
          <Form.Item name="is_active" label="状态">
            <Select>
              <Select.Option value={true}>启用</Select.Option>
              <Select.Option value={false}>禁用</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
      <Modal title={`分配角色 - ${roleAssignUserName}`} open={roleModalOpen} width={400} onOk={handleSaveRole} confirmLoading={roleSubmitting} onCancel={() => setRoleModalOpen(false)}>
        <div style={{ padding: '16px 0' }}>
          <label style={{ display: 'block', marginBottom: 8 }}>选择角色</label>
          <Select style={{ width: '100%' }} placeholder="请选择角色" value={selectedRoleId} onChange={(v) => setSelectedRoleId(v)}>
            {roles.map(r => <Select.Option key={r.id} value={r.id}>{r.name}</Select.Option>)}
          </Select>
        </div>
      </Modal>
    </Card>
  );
}
