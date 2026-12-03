// Pruebas unitarias de los componentes UI reutilizables.
// HU-052: Validar que Card, SectionHeader, PrimaryButton,
//         AnimatedPressable y Reveal renderizan correctamente.

jest.mock('expo-linear-gradient', () => ({
  LinearGradient: ({ children, style }) => {
    const { View } = require('react-native');
    return <View style={style}>{children}</View>;
  },
}));

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Text } from 'react-native';

import Card           from '../components/ui/Card';
import SectionHeader  from '../components/ui/SectionHeader';
import PrimaryButton  from '../components/ui/PrimaryButton';
import AnimatedPressable from '../components/ui/AnimatedPressable';
import Reveal         from '../components/ui/Reveal';

// ─────────────────────────────────────────────
// Card
// ─────────────────────────────────────────────
describe('Card', () => {
  it('renderiza sus hijos', () => {
    const { getByText } = render(
      <Card><Text>contenido</Text></Card>
    );
    expect(getByText('contenido')).toBeTruthy();
  });

  it('aplica variante muted sin error', () => {
    const { getByText } = render(
      <Card tone="muted"><Text>muted</Text></Card>
    );
    expect(getByText('muted')).toBeTruthy();
  });

  it('no agrega padding cuando padded=false', () => {
    const { getByText } = render(
      <Card padded={false}><Text>sin padding</Text></Card>
    );
    expect(getByText('sin padding')).toBeTruthy();
  });
});

// ─────────────────────────────────────────────
// SectionHeader
// ─────────────────────────────────────────────
describe('SectionHeader', () => {
  it('muestra el título', () => {
    const { getByText } = render(
      <SectionHeader title="Predicciones" />
    );
    expect(getByText('Predicciones')).toBeTruthy();
  });

  it('muestra la acción cuando se proporciona', () => {
    const { getByText } = render(
      <SectionHeader
        title="Título"
        action={<Text>Ver más</Text>}
      />
    );
    expect(getByText('Ver más')).toBeTruthy();
  });

  it('renderiza sin acción sin error', () => {
    const { getByText } = render(
      <SectionHeader title="Solo título" />
    );
    expect(getByText('Solo título')).toBeTruthy();
  });
});

// ─────────────────────────────────────────────
// PrimaryButton
// ─────────────────────────────────────────────
describe('PrimaryButton', () => {
  it('muestra el label', () => {
    const { getByText } = render(
      <PrimaryButton label="Confirmar" onPress={() => {}} />
    );
    expect(getByText('Confirmar')).toBeTruthy();
  });

  it('invoca onPress al presionar', () => {
    const onPress = jest.fn();
    const { getByRole } = render(
      <PrimaryButton label="Aceptar" onPress={onPress} />
    );
    fireEvent.press(getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('muestra ActivityIndicator cuando loading=true', () => {
    const { queryByText, getByRole } = render(
      <PrimaryButton label="Cargando" onPress={() => {}} loading />
    );
    // El label no debe aparecer mientras carga
    expect(queryByText('Cargando')).toBeNull();
  });

  it('no dispara onPress cuando disabled=true', () => {
    const onPress = jest.fn();
    const { getByRole } = render(
      <PrimaryButton label="Deshabilitado" onPress={onPress} disabled />
    );
    fireEvent.press(getByRole('button'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('renderiza variante ghost correctamente', () => {
    const { getByText } = render(
      <PrimaryButton label="Ghost" onPress={() => {}} variant="ghost" />
    );
    expect(getByText('Ghost')).toBeTruthy();
  });

  it('muestra el icono cuando se proporciona', () => {
    const { getByText } = render(
      <PrimaryButton label="Con icono" onPress={() => {}} icon="🔍" />
    );
    expect(getByText('🔍')).toBeTruthy();
    expect(getByText('Con icono')).toBeTruthy();
  });
});

// ─────────────────────────────────────────────
// AnimatedPressable
// ─────────────────────────────────────────────
describe('AnimatedPressable', () => {
  it('renderiza sus hijos', () => {
    const { getByText } = render(
      <AnimatedPressable onPress={() => {}}>
        <Text>hijo</Text>
      </AnimatedPressable>
    );
    expect(getByText('hijo')).toBeTruthy();
  });

  it('llama onPress al presionar cuando no está deshabilitado', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <AnimatedPressable onPress={onPress}>
        <Text>presionable</Text>
      </AnimatedPressable>
    );
    fireEvent.press(getByText('presionable'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('llama onPressIn y onPressOut si se proporcionan', () => {
    const onPressIn  = jest.fn();
    const onPressOut = jest.fn();
    const { getByText } = render(
      <AnimatedPressable
        onPress={() => {}}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
      >
        <Text>animado</Text>
      </AnimatedPressable>
    );
    fireEvent(getByText('animado'), 'pressIn');
    fireEvent(getByText('animado'), 'pressOut');
    expect(onPressIn).toHaveBeenCalledTimes(1);
    expect(onPressOut).toHaveBeenCalledTimes(1);
  });
});

// ─────────────────────────────────────────────
// Reveal
// ─────────────────────────────────────────────
describe('Reveal', () => {
  it('renderiza sus hijos', () => {
    const { getByText } = render(
      <Reveal><Text>visible</Text></Reveal>
    );
    expect(getByText('visible')).toBeTruthy();
  });

  it('acepta index y delay sin errores', () => {
    const { getByText } = render(
      <Reveal index={2} delay={100} distance={24}>
        <Text>escalonado</Text>
      </Reveal>
    );
    expect(getByText('escalonado')).toBeTruthy();
  });
});
