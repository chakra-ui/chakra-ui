import { Progress } from "@chakra-ui/react"
import { InfoTip } from "compositions/ui/toggle-tip"

export const ProgressWithLabelInfo = () => {
  return (
    <Progress.Root value={50} maxW="240px">
      <Progress.Label mb="2">
        Uploading
        <InfoTip>Uploading document to the server</InfoTip>
      </Progress.Label>
      <Progress.Track>
        <Progress.Range />
      </Progress.Track>
    </Progress.Root>
  )
}
