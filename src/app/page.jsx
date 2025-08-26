
"use client"
import { Layout, Row, Col, Typography, Button } from "antd"
import Link from "next/link"

const { Footer } = Layout
const { Title } = Typography
export default function home() {



  return (


    <div>

      <Layout style={{ padding: "15px", backgroundColor: "black" }}>
        <div style={{ display: "flex", alignItems: "center",gap:"100px" }}>
          <p style={{ fontSize: "50px", color: "white" }}>Abhirath</p>

          <div style={{ display: "flex",gap:"100px",fontSize:"20px" }}>

            <Link href="/">Home</Link>
            <Link href="/">Menu</Link>
            <Link href="/">About</Link>

          </div>
        </div>
      </Layout>

      <div style={{display:"flex",alignItems:"center",marginTop:'50px',marginLeft:"400px"}}>
        <Row gutter={300}>
          
          <Col xs={24} md={12} span={100}>
            <Title level={5} >Welcome</Title>
          </Col>

          
          <Col xs={24} md={12} style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <Button type="primary">Click Me</Button>
          </Col>
        </Row>
      </div>

      <Footer style={{backgroundColor:"black",marginTop:"420px"}}>
        <p>...</p>
      </Footer>

    </div>

  )
}