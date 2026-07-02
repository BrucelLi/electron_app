import { useEffect, useState } from 'react';
import { Card, Flex, Typography } from 'antd';

import { cn } from '@/app/utils/cn';

const { Paragraph, Text, Title } = Typography;

function App() {
  const [filePath, setFilePath] = useState<string | null>(null);

  const appName = import.meta.env.VITE_APP_NAME || 'development';

  useEffect(() => window.electronAPI.onFileSelected(setFilePath), []);

  return (
    <div className={cn('min-h-screen bg-red-300 p-6')}>
      <Card className={cn('m-auto')}>
        <Flex vertical gap={16}>
          <div>
            <Title level={2}>Hello Electron + React 4444 🚀</Title>
            <Text type="secondary">appName: {appName}</Text>
          </div>

          <div className={cn('t-bold-extra-large')}>44213121231</div>

          {filePath && <Paragraph>已选择：{filePath}</Paragraph>}
        </Flex>
      </Card>
    </div>
  );
}

export default App;
