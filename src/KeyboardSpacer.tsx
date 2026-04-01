import React, { useEffect, useState } from 'react';
import {
  Keyboard,
  LayoutAnimation,
  View,
  Dimensions,
  Platform,
  StyleSheet,
  ViewStyle,
  EmitterSubscription,
} from 'react-native';

type Props = {
  topSpacing?: number;
  onToggle?: (isOpen: boolean, height: number) => void;
  style?: ViewStyle;
};

const styles = StyleSheet.create({
  container: {
    left: 0,
    right: 0,
    bottom: 0,
  },
});

const defaultAnimation = {
  duration: 500,
  create: {
    duration: 300,
    type: LayoutAnimation.Types.easeInEaseOut,
    property: LayoutAnimation.Properties.opacity,
  },
  update: {
    type: LayoutAnimation.Types.spring,
    springDamping: 200,
  },
};

const KeyboardSpacer: React.FC<Props> = ({
  topSpacing = 0,
  onToggle = () => {},
  style,
}) => {
  const [keyboardSpace, setKeyboardSpace] = useState(0);

  useEffect(() => {
    const updateListener =
      Platform.OS === 'android' ? 'keyboardDidShow' : 'keyboardWillShow';
    const resetListener =
      Platform.OS === 'android' ? 'keyboardDidHide' : 'keyboardWillHide';

    const updateSub: EmitterSubscription = Keyboard.addListener(
      updateListener,
      (event) => {
        if (!event.endCoordinates) return;

        let animationConfig = defaultAnimation;

        if (Platform.OS === 'ios') {
          animationConfig = LayoutAnimation.create(
            event.duration,
            LayoutAnimation.Types[event.easing],
            LayoutAnimation.Properties.opacity
          );
        }

        LayoutAnimation.configureNext(animationConfig);

        const screenHeight = Dimensions.get('window').height;
        const space = screenHeight - event.endCoordinates.screenY + topSpacing;

        setKeyboardSpace(space);
        onToggle(true, space);
      }
    );

    const resetSub: EmitterSubscription = Keyboard.addListener(
      resetListener,
      (event) => {
        let animationConfig = defaultAnimation;

        if (Platform.OS === 'ios') {
          animationConfig = LayoutAnimation.create(
            event?.duration || 250,
            LayoutAnimation.Types[event?.easing] || 'keyboard',
            LayoutAnimation.Properties.opacity
          );
        }

        LayoutAnimation.configureNext(animationConfig);

        setKeyboardSpace(0);
        onToggle(false, 0);
      }
    );

    return () => {
      updateSub.remove();
      resetSub.remove();
    };
  }, [topSpacing, onToggle]);

  return <View style={[styles.container, { height: keyboardSpace }, style]} />;
};

export default KeyboardSpacer;
