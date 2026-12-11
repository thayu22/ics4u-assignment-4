import { Dialog, VisuallyHidden } from "@radix-ui/themes";
import type { ReactNode } from "react";

type ModalProps = {
  isOpen: boolean;
  children: ReactNode;
  onClose: () => void;
};

export const Modal = ({ isOpen, children, onClose }: ModalProps) => {
  return (
    <Dialog.Root onOpenChange={onClose} open={isOpen}>
      <VisuallyHidden>
        <Dialog.Title>Modal</Dialog.Title>
        <Dialog.Description>Modal</Dialog.Description>
      </VisuallyHidden>
      <Dialog.Content maxHeight="60vh" maxWidth="800px">
        {children}
      </Dialog.Content>
    </Dialog.Root>
  );
};
