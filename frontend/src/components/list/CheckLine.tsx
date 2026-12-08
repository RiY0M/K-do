import { Dispatch, ReactNode, SetStateAction } from "react";
import Checkbox from "../inputs/Checkbox";
import { Kdo, KdoUpdate } from "../../interfaces/Kdo";
import IconInlineText from "../statics/IconInlineText";
import LinksModal from "../modals/LinksModal";
import { CSS } from "../../services/utils";
import VolontaryKdo from "./friend/VoluntaryKdo";
import KdoNewsTag from "./friend/KdoNewsTag";
import TakeList from "./friend/TakeList";

interface Props {
  kdo: Kdo;
  listAuthorId?: string;
  dragHandle?: ReactNode;
  editable?: boolean;
  isLinksModalOpen: boolean;
  children: ReactNode;
  setIsLinksModalOpen: Dispatch<SetStateAction<boolean>>;
  updateCheck: (checkStatus: boolean) => void;
  onUpdate: (kdo: KdoUpdate) => void;
}

export default function CheckLine({
  kdo,
  listAuthorId = "",
  dragHandle,
  editable = false,
  isLinksModalOpen,
  children,
  setIsLinksModalOpen,
  updateCheck,
  onUpdate,
}: Readonly<Props>) {
  const hasNews = !!kdo.news;
  const isVolontaryKdo = kdo.author && kdo.author.id !== listAuthorId;
  const takenBy = kdo.takenBy ?? [];
  const hasTakenBy = takenBy.length > 0;
  const isChecked = kdo.isChecked || hasTakenBy;


  const styles: CSS = {
    captionDiv: {
      backgroundColor: "var(--action)",
      borderRadius: "var(--md-border-radius)",
      transform: "translateX(-350%)",
      width: "calc(var(--xs-size)/5)",
      height: "100%",
      opacity: .5,
    },
    isChecked: {
      textDecoration: isChecked ? "line-through" : "",
    },
  };

  const nbCaptions = [
    hasNews,
    isVolontaryKdo,
    hasTakenBy,
  ].filter((caption) => caption).length
  const hasCaption = nbCaptions > 0;

  return (
    <div className="relative sm-gap">
      {hasCaption && <div className="absolute" style={styles.captionDiv}></div>}

      {hasNews &&
        <KdoNewsTag news={kdo.news!} />
      }
      {isVolontaryKdo &&
        <VolontaryKdo user={kdo.author!} isCheckedByUser={kdo.isChecked ?? false} />
      }
      {hasTakenBy &&
        <TakeList users={takenBy} />
      }

      <IconInlineText className="checkline-row" style={styles.isChecked}>
        {dragHandle && <span className="icon-slot">{dragHandle}</span>}

        <span className="icon-slot">
          <Checkbox
            name={`check-${kdo.id}`}
            checked={isChecked}
            setChecked={updateCheck}
          />
        </span>

        {children}

        <LinksModal
          kdo={kdo}
          editable={editable}
          open={isLinksModalOpen}
          onClose={() => setIsLinksModalOpen(false)}
          onUpdate={onUpdate}
        />
      </IconInlineText>
    </div>
  );
}
