"use client";
import styles from "./FiltersModal.module.css";
import Modal from "./Modal";
import NumberOfPeople from "../FiltersModalComponents/NumberOfPeople";
import NumberOfRooms from "../FiltersModalComponents/NumberOfRooms";
import DefiniteAccommodations from "../FiltersModalComponents/DefiniteAccommodations";
import SelectCity from "../FiltersModalComponents/SelectCity";
import ResidenceType from "../FiltersModalComponents/ResidenceType";
import { RootState } from "../../../../lib/store";
import { useDispatch, useSelector } from "react-redux";
import { residenceTypeSlice } from "../../../../lib/slices/residenceTypeSlice";
import { citySlice } from "../../../../lib/slices/citySlice";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
interface VerifyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}
function FiltersModal({ isOpen, onClose }: VerifyModalProps) {
  const dispatch = useDispatch();
  const router = useRouter();
  const selectedResidenceType = useSelector(
    (state: RootState) => state.residenceType.selectedResidenceType
  );

  const selectedCity = useSelector(
    (state: RootState) => state.city.selectedCity
  );

  const handleClick = () => {
    if (selectedCity?.id || selectedResidenceType?.id) {
      const searchParams = new URLSearchParams(window.location.search);

      if (selectedCity?.id) {
        searchParams.set("category_location", selectedCity.id.toString());
      }

      if (selectedResidenceType?.id) {
        searchParams.set("category", selectedResidenceType.id.toString());
      }

      router.push(`/residences-list?${searchParams.toString()}`);
    }
  };

  const handleReset = () => {
    router.push(`/residences-list`);
    dispatch(residenceTypeSlice.actions.clearSelectedResidenceType());
    dispatch(citySlice.actions.clearSelectedCity());
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={styles.filtersModalConainer}>
        <div className={styles.filtersModalTopConainer}>
          <h1 className={styles.filtersModalTilte}>فیلتر ها</h1>
          <div className={styles.filtersModalHorizontalLine}></div>
        </div>

        <div className={styles.filtersModalMiddleConainer}>
          <NumberOfPeople />
          <NumberOfRooms />
          <DefiniteAccommodations />
          <SelectCity />
          <ResidenceType />
          {/* <div className={styles.filtersModalResidenceRegulationsContainer}>
                        <span>filtersModalResidenceRegulationsContainer</span>
                    </div>
                    <div className={styles.filtersModalScoreContainer}>
                        <span>filtersModalScoreContainer</span>
                    </div>
                    <div className={styles.filtersModalSpecialFeaturesContainer}>
                        <span>filtersModalSpecialFeaturesContainer</span>
                    </div>
                    <div className={styles.filtersModalEquippedWithContainer}>
                        <span>filtersModalEquippedWithContainer</span>
                    </div>
                    <div className={styles.filtersModalBasicFacilitiesContainer}>
                        <span>filtersModalBasicFacilitiesContainer</span>
                    </div> */}
        </div>

        <div className={styles.filtersModalBottomConainer}>
          <div className={styles.filtersModalHorizontalLine}></div>
          <div className={styles.removeApplyFilterBtn}>
            <button className={styles.removeFilterBtn} onClick={handleReset}>
              حذف فیلتر
            </button>
            <button className={styles.applyFilterBtn} onClick={handleClick}>
              اعمال تغییرات
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
export default FiltersModal;
