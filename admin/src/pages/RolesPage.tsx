import { useCallback, useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, message, Popconfirm, Spin } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import request from '@/utils/request';

interface RoleRecord {
  id: number;
  name: string;
  code: string;
  description?: string;
  permissions?: number[];
}

interface PermissionOption {
  id: number;
  name: string;
}

export function RolesPage() {
  const [roles, setRoles] = useState<RoleRecord[]>([]);
  const [permissions, setPermissions] = useState<PermissionOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();

  const loadRoles = useCallback(async () => {
    setLoading(true);
    try {
      const [roleRes, permRes] = await Promise.all([
        request.get<{ items: RoleRecord[] }>('/roles'),
        request.get<{ items: PermissionOption[] }>('/permissions'),
      ]);
      const roleData = roleRes as any;
      setRoles(Array.isArray(roleData) ? roleData : (roleData?.items || []));
      const permData2 = permRes as any;
      setPermissions(Array.isArray(permData2) ? permData2 : (permData2?.items || []));
    } catch {
      message.error('加载角色列表失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadRoles(); }, [loadRoles]);

  const columns: ColumnsType<RoleRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '角色名称', dataIndex: 'name' },
    { title: '编码', dataIndex: 'code' },
    { title: '描述', dataIndex: 'description', ellipsis: true },
    {
      title: '权限数',
      dataIndex: 'permissions',
      render: (v: number[]) => <Tag color="blue">{v?.length || 0} 项</Tag>,
    },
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

  const handleOpen = (record?: RoleRecord) => {
    setEditingId(record?.id ?? null);
    form.resetFields();
    if (record) {
      form.setFieldsValue({
        name: record.name,
        code: record.code,
        description: record.description || '',
        permission_ids: record.permissions || [],
      });
    }
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      if (editingId) {
        await request.put(`/roles/${editingId}`, values);
      } else {
        await request.post('/roles', values);
      }
      message.success(editingId ? '角色已更新' : '角色已创建');
      setModalOpen(false);
      await loadRoles();
    } catch {
      message.error('操作失败');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await request.delete(`/roles/${id}`);
      message.success('已删除');
      await loadRoles();
    } catch {
      message.error('删除失败');
    }
  };

  return (
    <Card
      title="角色管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpen()}>新增角色</Button>}
    >
      <Spin spinning={loading}>
        <Table columns={columns} dataSource={roles} rowKey="id" pagination={{ pageSize: 10 }} />
      </Spin>
      <Modal
        title={editingId ? '编辑角色' : '新增角色'}
        open={modalOpen}
        width={500}
        onOk={handleSubmit}
        confirmLoading={submitting}
        onCancel={() => setModalOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="角色名称" rules={[{ required: true, message: '请输入角色名称' }]}>
            <Input placeholder="如：内容编辑员" />
          </Form.Item>
          <Form.Item name="code" label="角色编码" rules={[{ required: true, message: '请输入角色编码' }]}>
            <Input placeholder="如：editor（英文，唯一标识）" disabled={!!editingId} />
          </Form.Item>
          <Form.Item name="description" label="描述">
            <Input.TextArea rows={2} placeholder="请输入角色描述" />
          </Form.Item>
          <Form.Item name="permission_ids" label="关联权限">
            <Select mode="multiple" placeholder="请选择权限" allowClear>
              {permissions.map(p => <Select.Option key={p.id} value={p.id}>{p.name}</Select.Option>)}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
