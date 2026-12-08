import { CSS } from "../../../services/utils";
import { Kdo, KdoUpdate } from "../../../interfaces/Kdo";
import { checkFriendKdo } from "../../../services/api/kdos";
import { getCurrentUser } from "../../../services/authStorage";
import { useState } from "react";
import NoStyleButton from "../../buttons/NoStyleButton";
import LinkSvg from "../../../assets/svgs/LinkSvg";
import CheckLine from "../CheckLine";
// import Markdown from "../../Markdown"; // TODO markdown: put back later

interface Props {
  kdo: Kdo;
  listAuthorId: string;
  onUpdate: (kdo: KdoUpdate) => void;
}

export default function FriendCheckLine({
  kdo,
  listAuthorId,
  onUpdate,
}: Readonly<Props>) {
  const user = getCurrentUser();
  const takenBy = kdo.takenBy ?? [];
  const [isLinksModalOpen, setIsLinksModalOpen] = useState(false);
  const linkCount = kdo.links?.length ?? 0;

  const updateCheck = async (checkStatus: boolean) => {
    if (!user) return;

    // Updated right away, then replaced by what the server says
    onUpdate({
      id: kdo.id,
      takenBy: checkStatus
        ? [...takenBy, { id: user.id, name: user.name, isFriend: false }]
        : takenBy.filter((friend) => friend.id !== user.id),
    });

    try {
      const updatedKdo = await checkFriendKdo(kdo.id, checkStatus);
      onUpdate({ id: kdo.id, takenBy: updatedKdo.takenBy ?? [] });
    } catch (error) {
      console.error(error);
      onUpdate({ id: kdo.id, takenBy: takenBy });
    }
  }

  const styles: CSS = {
    span: {
      flex: 1,
      whiteSpace: "pre-wrap",
      overflowWrap: "anywhere",
    },
  };

  return (
    <CheckLine
      kdo={kdo}
      listAuthorId={listAuthorId}
      isLinksModalOpen={isLinksModalOpen}
      setIsLinksModalOpen={setIsLinksModalOpen}
      updateCheck={updateCheck}
      onUpdate={onUpdate}
    >
      <span style={styles.span}>
        {kdo.label}
        {/* <Markdown text={kdo.label} /> */}
      </span>

      {linkCount > 0 &&
        <span className="icon-slot">
          <NoStyleButton onClick={() => setIsLinksModalOpen(true)} title={`Liens (${linkCount})`}>
            <LinkSvg />
          </NoStyleButton>
        </span>
      }
    </CheckLine>
  );
}
