import { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface RoleRecord {
  id: number;
  name: string;
  description: string;
  permissions: string[];
  user_count: number;
}

const mockRoles: RoleRecord[] = [
  { id: 1, name: '超级管理员', description: '拥有系统所有权限', permissions: ['全部权限'], user_count: 1 },
  { id: 2, name: '内容编辑', description: '管理产品、新闻、案例等内容', permissions: ['product:view', 'product:create', 'product:update', 'news:view', 'news:create', 'news:update'], user_count: 2 },
  { id: 3, name: '运营管理员', description: '管理网点、合作、招聘等业务', permissions: ['store:view', 'store:create', 'store:update', 'franchise:view', 'franchise:update'], user_count: 1 },
];

export function RolesPage() {
  const [roles] = useState(mockRoles);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<RoleRecord | null>(null);
  const [form] = Form.useForm();

  const columns: ColumnsType<RoleRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '角色名称', dataIndex: 'name' },
    { title: '描述', dataIndex: 'description' },
    {
      title: '权限数',
      dataIndex: 'permissions',
      render: (perms: string[]) => <Tag>{perms.length} 项权限</Tag>,
    },
    { title: '用户数', dataIndex: 'user_count' },
    {
      title: '操作',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
          <Popconfirm title="确认删除？" onConfirm={() => message.success('已删除')}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleEdit = (role: RoleRecord) => {
    setEditingRole(role);
    form.setFieldsValue({
      name: role.name,
      description: role.description,
      permissions: role.permissions,
    });
    setModalOpen(true);
  };
  return (
    <Card
      title="角色管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingRole(null); form.resetFields(); setModalOpen(true); }}>新增角色</Button>}
    >
      <Table columns={columns} dataSource={roles} rowKey="id" pagination={{ pageSize: 10 }} />

      <Modal title={editingRole ? "编辑角色" : "新增角色"} open={modalOpen} onOk={() => { message.success('操作成功'); setModalOpen(false); }} onCancel={() => setModalOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="角色名称" rules={[{ required: true }]}>
            <Input placeholder="请输入角色名称" />
          </Form.Item>
          <Form.Item name="description" label="描述">
            <Input.TextArea placeholder="请输入角色描述" rows={3} />
          </Form.Item>
          <Form.Item name="permissions" label="权限">
            <Select mode="multiple" placeholder="请选择权限">
              <Select.OptGroup label="产品管理">
                <Select.Option value="product:view">查看</Select.Option>
                <Select.Option value="product:create">创建</Select.Option>
                <Select.Option value="product:update">编辑</Select.Option>
                <Select.Option value="product:delete">删除</Select.Option>
              </Select.OptGroup>
              <Select.OptGroup label="新闻管理">
                <Select.Option value="news:view">查看</Select.Option>
                <Select.Option value="news:create">创建</Select.Option>
                <Select.Option value="news:update">编辑</Select.Option>
                <Select.Option value="news:delete">删除</Select.Option>
              </Select.OptGroup>
              <Select.OptGroup label="网点管理">
                <Select.Option value="store:view">查看</Select.Option>
                <Select.Option value="store:create">创建</Select.Option>
                <Select.Option value="store:update">编辑</Select.Option>
                <Select.Option value="store:delete">删除</Select.Option>
              </Select.OptGroup>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
