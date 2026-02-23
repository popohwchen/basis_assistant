import React, { useState } from 'react';
import { Layout, Menu, Button, Space } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import StrategyConfig from './components/StrategyConfig';
import BacktestResults from './components/BacktestResults';
import DataManager from './components/DataManager';
import './App.css';

const { Header, Sider, Content } = Layout;

type MenuItem = 'strategy' | 'backtest' | 'data';

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuItem>('strategy');
  const [backtestResults, setBacktestResults] = useState(null);

  const renderContent = () => {
    switch (activeMenu) {
      case 'strategy':
        return <StrategyConfig onBacktestResults={setBacktestResults} />;
      case 'backtest':
        return <BacktestResults data={backtestResults} />;
      case 'data':
        return <DataManager />;
      default:
        return <StrategyConfig onBacktestResults={setBacktestResults} />;
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div className="logo">
          {!collapsed && <h2>多空策略回测</h2>}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[activeMenu]}
          onClick={(e) => setActiveMenu(e.key as MenuItem)}
          items={[
            {
              key: 'strategy',
              label: '策略配置',
            },
            {
              key: 'backtest',
              label: '回测结果',
            },
            {
              key: 'data',
              label: '数据管理',
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', padding: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <Space>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{ fontSize: '16px', width: 64, height: 64 }}
            />
            <h1 style={{ margin: 0 }}>Basis Assistant - 多空策略回测助手</h1>
          </Space>
        </Header>
        <Content style={{ margin: '24px 16px', padding: 24, background: '#fff', borderRadius: 8 }}>
          {renderContent()}
        </Content>
      </Layout>
    </Layout>
  );
};

export default App;
