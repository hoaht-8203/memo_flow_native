import React from 'react';
import { View, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme';
import { Text } from '../ui/Text';
import { Button } from '../ui/Button';

interface ExitConfirmModalProps {
  visible: boolean;
  onContinue: () => void;
  onConfirmExit: () => void;
}

export function ExitConfirmModal({
  visible,
  onContinue,
  onConfirmExit,
}: ExitConfirmModalProps) {
  const { theme } = useTheme();

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onContinue}
    >
      <View style={[styles.backdrop, { backgroundColor: theme.colors.scrim }]}>
        <View
          style={[
            styles.sheet,
            {
              backgroundColor: theme.colors.canvas,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Text variant="title" weight="700" color="ink">
            Tạm dừng phiên học?
          </Text>

          <Text variant="body" color="inkSecondary" style={{ marginTop: 6, lineHeight: 22 }}>
            Tiến trình đã học sẽ được lưu tự động. Bạn có thể tiếp tục bất cứ lúc nào từ màn hình Hôm nay.
          </Text>

          <View style={styles.actionCol}>
            <Button
              label="Tiếp tục học"
              variant="primary"
              size="md"
              onPress={onContinue}
              style={{ width: '100%' }}
            />
            <Button
              label="Tạm dừng và về Hôm nay"
              variant="ghost"
              size="md"
              onPress={onConfirmExit}
              style={{ width: '100%' }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderWidth: 1,
    padding: 24,
    paddingBottom: 36,
    gap: 12,
  },
  actionCol: {
    gap: 8,
    marginTop: 12,
  },
});
