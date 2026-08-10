import {
  CircleCheck,
  CircleX,
  Info,
  LoaderCircle,
  TriangleAlert,
  X,
} from "lucide-react"
import { Toaster } from "sonner"

export function AppToaster() {
  return (
    <Toaster
      theme="light"
      position="top-right"
      expand
      closeButton
      richColors={false}
      visibleToasts={4}
      gap={10}
      duration={4_200}
      offset={{ top: 18, right: 18 }}
      mobileOffset={{ top: 12, left: 12, right: 12 }}
      swipeDirections={["right", "left"]}
      containerAriaLabel="Varaqla bildirishnomalari"
      icons={{
        success: <CircleCheck />,
        error: <CircleX />,
        warning: <TriangleAlert />,
        info: <Info />,
        loading: <LoaderCircle className="animate-spin" />,
        close: <X />,
      }}
      toastOptions={{
        closeButtonAriaLabel: "Bildirishnomani yopish",
        classNames: {
          toast: "varaqla-toast",
          content: "varaqla-toast__content",
          title: "varaqla-toast__title",
          description: "varaqla-toast__description",
          icon: "varaqla-toast__icon",
          closeButton: "varaqla-toast__close",
          actionButton: "varaqla-toast__action",
          cancelButton: "varaqla-toast__cancel",
          success: "varaqla-toast--success",
          error: "varaqla-toast--error",
          warning: "varaqla-toast--warning",
          info: "varaqla-toast--info",
          loading: "varaqla-toast--loading",
          default: "varaqla-toast--default",
        },
      }}
    />
  )
}
