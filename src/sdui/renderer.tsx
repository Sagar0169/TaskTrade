import React from 'react';
import { View, Text } from 'react-native';
import { componentRegistry } from './registry';

interface Props {
  component: {
    type: string;
    data: any;
  };
}

const Renderer = ({ component }: Props) => {
  const Component = componentRegistry[component.type];

  if (!Component) {
    console.warn(`Unknown component: ${component.type}`);

    return (
      <View
        style={{
          marginHorizontal: 20,
          backgroundColor: '#2A2A2A',
          borderRadius: 16,
          padding: 20,
          marginBottom: 20,
          borderWidth: 1,
          borderColor: '#444',
        }}
      >
        <Text
          style={{
            color: '#999',
            fontSize: 14,
          }}
        >
          Unsupported component: {component.type}
        </Text>
      </View>
    );
  }

  return <Component data={component.data} />;
};

export default Renderer;
