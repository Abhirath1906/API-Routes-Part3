
import { Layout, Table, Popconfirm, Divider, Button, Input, Spin, Space, Modal, message, Form } from "antd"
import React, { useEffect, useState } from "react"

const { Header, Content } = Layout

export default function Home() {

  const [StudentList, setStudentList] = useState([])
  const [Filtered, setFiltered] = useState([])
  const [Loading, setLoading] = useState(false)
  const [Search, setSearch] = useState("")
  const [form] = Form.useForm()
  const [OpenModal, setOpenModal] = useState(false)
  const [Editing, setEditing] = useState(null)


  const fetchStudent = async () => {

    try {
      setLoading(true)
      const res = await fetch(`/api/students/`)
      if (!res.ok) throw new Error("Error")
      message.success("Success")
      const real = await res.json()
      setStudentList(real)
      setFiltered(real)
    } catch {
      console.log("Error")
      message.error("Error")
    } finally {
      setLoading(false)
      console.log("Success")
      message.success("Success")
    }

  }

  useEffect(() => {
    fetchStudent()
  }, [])



  useEffect(() => {

    const searchhh = StudentList.filter((ll) =>
      ll.name.toLowerCase().includes(Search.toLocaleLowerCase())
    )

    setFiltered(searchhh)
  }, [StudentList, Search])




  const handleSubmit = async (values) => {
    setLoading(true)

    const method = Editing ? "PUT" : "POST"
    const url = Editing ? `/api/students/${Editing.id}` : `/api/students`

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      })

      if (!res.ok) throw new Error("ERROR")
      message.success(Editing ? "Edit success" : "Add success")
      await fetchStudent()
      form.resetFields()
      setEditing(null)
      setOpenModal(false)

    } catch {
      console.log("Error")
    } finally {
      setLoading(false)
      console.log("SUCCESS")
    }
  }



  const handleDelete = async (id) => {
    setLoading(true)

    try {
      const res = await fetch(`/api/students/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("ERROR")
      message.success("Success Deleted!");
      await fetchStudent()

    } catch {
      console.log("ERROR")
    } finally {
      setLoading(false)
      console.log("Delete success")
    }
  }



  const cl = [
    { title: "Student name", dataIndex: "name", key: "name" },
    { title: "Major", dataIndex: "major", key: "major" },
    {
      title: "Action", key: "action",
      render: (_, record) => (
        <Space>
          <Button
            onClick={() => {
              setEditing(record);
              form.setFieldsValue(record);
              setOpenModal(true)
            }}
            type="primary">Edit</Button>


          <Popconfirm
            title="Delete student?"
            okText="Yes"
            cancelText="No"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button type="default" danger>Delete</Button>
          </Popconfirm>
        </Space>
      )
    },
  ]


  return (

    <>

      <Layout>
        <Header style={{ backgroundColor: "black", color: "white" }}>
          <p style={{ fontSize: "40px", fontWeight: "bold" }}>CIHUYY</p>
        </Header>

        <Content style={{ padding: "50px", height: "100vh" }}>

          <p style={{ fontSize: "30px", fontWeight: "500" }}>Student List</p>
          <Divider />
          <Button onClick={() => {
            setEditing(null); setOpenModal(true); form.resetFields()
          }}>Add Product</Button>

          <Input
            value={Search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Student"
          />

          <Spin spinning={Loading} tip="Loading...">
            <Table
              columns={cl}
              dataSource={Filtered}
              rowKey="id"

            />
          </Spin>

          <Modal

            title={Editing ? "Edit Product" : "Add Product"}
            onCancel={() => {
              setEditing(null)
              setOpenModal(false)
            }}
            open={OpenModal}
            onOk={() => form.submit()}
            okText="save"
          >

            <Form form={form} onFinish={handleSubmit}>
              <Form.Item
                label="Student name"
                name="name"
                rules={[{ required: true, message: "PLease type the student name" }]}
              >
                <Input placeholder="Type Student name" />
              </Form.Item>


              <Form.Item
                label="Major"
                name="major"
                rules={[{ required: true, message: "Please type the major" }]}
              >
                <Input placeholder="Type the Major" />
              </Form.Item>
            </Form>
          </Modal>


        </Content>
      </Layout>


    </>
  )
}